// Shopping cart state
let cart = [];
let selectedCategory = 'Tất cả';

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    loadCategories();
    loadMenu();
    loadCartFromStorage();
    setMinDate();
});

// Set minimum date for delivery to today
function setMinDate() {
    const today = new Date().toISOString().split('T')[0];
    document.querySelector('input[name="deliveryDate"]').setAttribute('min', today);
}

// Load categories
function loadCategories() {
    const categories = ['Tất cả', ...new Set(MENU_DATA.map(item => item.category))].sort();
    const categoryContainer = document.getElementById('categories');
    
    categoryContainer.innerHTML = categories.map(cat => `
        <button 
            onclick="filterByCategory('${cat}')" 
            class="category-btn px-4 py-2 rounded-lg whitespace-nowrap ${cat === 'Tất cả' ? 'active' : 'bg-white hover:bg-gray-100'} transition"
        >
            ${cat}
        </button>
    `).join('');
}

// Filter by category
function filterByCategory(category) {
    selectedCategory = category;
    
    // Update active button
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active', 'bg-green-600', 'text-white');
        btn.classList.add('bg-white', 'hover:bg-gray-100');
    });
    event.target.classList.add('active', 'bg-green-600', 'text-white');
    event.target.classList.remove('bg-white', 'hover:bg-gray-100');
    
    loadMenu();
}

// Load menu items
function loadMenu() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const menuContainer = document.getElementById('menu-container');
    
    let filteredMenu = MENU_DATA;
    
    // Filter by category
    if (selectedCategory !== 'Tất cả') {
        filteredMenu = filteredMenu.filter(item => item.category === selectedCategory);
    }
    
    // Filter by search
    if (searchTerm) {
        filteredMenu = filteredMenu.filter(item => 
            item.name.toLowerCase().includes(searchTerm) ||
            item.category.toLowerCase().includes(searchTerm)
        );
    }
    
    if (filteredMenu.length === 0) {
        menuContainer.innerHTML = `
            <div class="col-span-2 text-center py-12 text-gray-400">
                <i class="fas fa-search text-5xl mb-3"></i>
                <p class="text-lg">Không tìm thấy món ăn phù hợp</p>
            </div>
        `;
        return;
    }
    
    menuContainer.innerHTML = filteredMenu.map((item, index) => `
        <div class="menu-item bg-white rounded-lg shadow-md overflow-hidden">
            <div class="h-48 bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                <i class="fas fa-utensils text-5xl text-green-600"></i>
            </div>
            <div class="p-4">
                <div class="mb-2">
                    <span class="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">${item.category}</span>
                </div>
                <h3 class="font-semibold text-lg mb-2 line-clamp-2">${item.name}</h3>
                <div class="flex items-center justify-between mb-3">
                    <span class="text-2xl font-bold text-green-600">${formatPrice(item.price)}</span>
                    <span class="text-sm text-gray-500">/${item.unit}</span>
                </div>
                <button 
                    onclick="addToCart(${index})" 
                    class="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
                >
                    <i class="fas fa-plus mr-2"></i>Thêm vào giỏ
                </button>
            </div>
        </div>
    `).join('');
}

// Filter menu by search
function filterMenu() {
    loadMenu();
}

// Add item to cart
function addToCart(index) {
    const filteredMenu = selectedCategory === 'Tất cả' 
        ? MENU_DATA 
        : MENU_DATA.filter(item => item.category === selectedCategory);
    
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    let displayMenu = filteredMenu;
    
    if (searchTerm) {
        displayMenu = filteredMenu.filter(item => 
            item.name.toLowerCase().includes(searchTerm) ||
            item.category.toLowerCase().includes(searchTerm)
        );
    }
    
    const item = displayMenu[index];
    const existingItem = cart.find(cartItem => cartItem.name === item.name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }
    
    updateCart();
    saveCartToStorage();
}

// Update cart display
function updateCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const totalPrice = document.getElementById('total-price');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartCount.textContent = totalItems;
    totalPrice.textContent = formatPrice(total);
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="text-center text-gray-400 py-8">
                <i class="fas fa-shopping-cart text-5xl mb-2"></i>
                <p>Giỏ hàng trống</p>
            </div>
        `;
        checkoutBtn.disabled = true;
    } else {
        cartItemsContainer.innerHTML = cart.map((item, index) => `
            <div class="flex items-center gap-3 mb-3 pb-3 border-b">
                <div class="flex-1">
                    <h4 class="font-semibold text-sm">${item.name}</h4>
                    <p class="text-green-600 font-semibold">${formatPrice(item.price * item.quantity)}</p>
                </div>
                <div class="flex items-center gap-2">
                    <button 
                        onclick="updateQuantity(${index}, -1)"
                        class="w-7 h-7 bg-gray-200 rounded hover:bg-gray-300"
                    >
                        <i class="fas fa-minus text-xs"></i>
                    </button>
                    <span class="w-8 text-center font-semibold">${item.quantity}</span>
                    <button 
                        onclick="updateQuantity(${index}, 1)"
                        class="w-7 h-7 bg-green-600 text-white rounded hover:bg-green-700"
                    >
                        <i class="fas fa-plus text-xs"></i>
                    </button>
                </div>
                <button 
                    onclick="removeFromCart(${index})"
                    class="text-red-500 hover:text-red-700"
                >
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
        checkoutBtn.disabled = false;
    }
}

// Update item quantity
function updateQuantity(index, delta) {
    cart[index].quantity += delta;
    
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    
    updateCart();
    saveCartToStorage();
}

// Remove item from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
    saveCartToStorage();
}

// Save cart to localStorage
function saveCartToStorage() {
    localStorage.setItem('phuonganh_cart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCartFromStorage() {
    const saved = localStorage.getItem('phuonganh_cart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCart();
    }
}

// Toggle cart visibility (for mobile)
function toggleCart() {
    const cartSidebar = document.getElementById('cart-sidebar');
    cartSidebar.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Show checkout form
function showCheckoutForm() {
    if (cart.length === 0) return;
    
    const modal = document.getElementById('checkout-modal');
    const checkoutItems = document.getElementById('checkout-items');
    const checkoutTotal = document.getElementById('checkout-total');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    checkoutItems.innerHTML = cart.map(item => `
        <div class="flex justify-between">
            <span>${item.name} x${item.quantity}</span>
            <span class="font-semibold">${formatPrice(item.price * item.quantity)}</span>
        </div>
    `).join('');
    
    checkoutTotal.textContent = formatPrice(total);
    
    // Update transfer content with placeholder
    document.getElementById('transfer-content').textContent = 'Dat hang [SĐT cua ban]';
    
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

// Close checkout form
function closeCheckoutForm() {
    const modal = document.getElementById('checkout-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Submit order
async function submitOrder(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const orderData = {
        customerName: formData.get('customerName'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        deliveryDate: formData.get('deliveryDate'),
        deliveryTime: formData.get('deliveryTime'),
        note: formData.get('note') || '',
        items: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        orderDate: new Date().toISOString(),
        orderId: 'ORD' + Date.now()
    };
    
    // Show loading
    closeCheckoutForm();
    const loadingModal = document.getElementById('loading-modal');
    loadingModal.classList.remove('hidden');
    loadingModal.classList.add('flex');
    
    try {
        const response = await fetch(N8N_WEBHOOK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(orderData)
        });
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        
        // Success
        loadingModal.classList.add('hidden');
        loadingModal.classList.remove('flex');
        
        showSuccessModal();
        
        // Clear cart
        cart = [];
        updateCart();
        saveCartToStorage();
        
        // Reset form
        event.target.reset();
        
    } catch (error) {
        console.error('Error:', error);
        loadingModal.classList.add('hidden');
        loadingModal.classList.remove('flex');
        alert('Có lỗi xảy ra khi đặt hàng. Vui lòng thử lại hoặc liên hệ trực tiếp: 0123456789');
    }
}

// Show success modal
function showSuccessModal() {
    const modal = document.getElementById('success-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

// Close success modal
function closeSuccessModal() {
    const modal = document.getElementById('success-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Format price
function formatPrice(price) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(price);
}
