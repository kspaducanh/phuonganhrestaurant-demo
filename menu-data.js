// Menu data for Phương Anh Restaurant
const MENU_DATA = [
  {
    "category": "Gà",
    "name": "Gà hầm nấm đông trùng  (1 con) 2kg",
    "unit": "Con",
    "price": 570000
  },
  {
    "category": "Gà",
    "name": "Gà hấp lá sen (0,5 con gà trống ta to)",
    "unit": "Đĩa",
    "price": 280000
  },
  {
    "category": "Gà",
    "name": "Gà trống ta hấp lá chanh (0,5con)",
    "unit": "Đĩa",
    "price": 280000
  },
  {
    "category": "Gà",
    "name": "Gà hấp lá chanh 0,5c",
    "unit": "Đĩa",
    "price": 200000
  },
  {
    "category": "Gà",
    "name": "Gà quay ngũ vị",
    "unit": "Đĩa",
    "price": 200000
  },
  {
    "category": "Gà",
    "name": "Gà chiên tẩm bột",
    "unit": "Đĩa",
    "price": 200000
  },
  {
    "category": "Gà",
    "name": "Gà không lối thoát 0,5 con",
    "unit": "Đĩa",
    "price": 250000
  },
  {
    "category": "Gà",
    "name": "gà rút xương sốt nấm 0,5c",
    "unit": "Đĩa",
    "price": 300000
  },
  {
    "category": "Gà",
    "name": "Gà đen Hmong",
    "unit": "kg",
    "price": 300000
  },
  {
    "category": "Gà chọi",
    "name": "hấp, nướng, xào lăn, tái, canh xương, lòng xào, nhựa mận",
    "unit": "Kg",
    "price": 330000
  },
  {
    "category": "Ngỗng",
    "name": "hấp, nướng, xào lăn, tái, nhựa mận, canh xương, cổ nhồi/tiết canh. Lòng mề xào tính thêm 50k/đĩa",
    "unit": "Kg",
    "price": 330000
  },
  {
    "category": "Vịt trời",
    "name": "Vịt trời cổ xanh",
    "unit": "Con",
    "price": 450000
  },
  {
    "category": "Chim câu",
    "name": "Chim câu quay ngũ vị",
    "unit": "COn",
    "price": 165000
  },
  {
    "category": "Chim câu",
    "name": "Chim câu băm & bánh đa",
    "unit": "Con",
    "price": 180000
  },
  {
    "category": "Tôm sú",
    "name": "Tôm sú chiên Hoàng Bào (10 con) z15",
    "unit": "Đĩa",
    "price": 760000
  },
  {
    "category": "Tôm sú",
    "name": "Tôm sú chiên Hạnh nhân  15",
    "unit": "Đĩa",
    "price": 760000
  },
  {
    "category": "Tôm sú",
    "name": "Tôm sú hấp nước dừa size 20",
    "unit": "Đĩa",
    "price": 550000
  },
  {
    "category": "Tôm sú",
    "name": "Tôm sú hấp bia size 20",
    "unit": "Đĩa",
    "price": 550000
  },
  {
    "category": "Tôm sú",
    "name": "Tôm sú chiên giòn (size 20con/kg)",
    "unit": "Đĩa",
    "price": 550000
  },
  {
    "category": "Tôm rảo",
    "name": "Tôm rảo chiên",
    "unit": "Đĩa",
    "price": 280000
  },
  {
    "category": "Cá hồi",
    "name": "Cá hồi sốt chanh leo",
    "unit": "Đĩa",
    "price": 420000
  },
  {
    "category": "Cá hồi",
    "name": "Gỏi cá hồi Nauy khay tròn",
    "unit": "Đĩa",
    "price": 420000
  },
  {
    "category": "Cá hồi",
    "name": "Gỏi cá hồi Nauy khay thuyền",
    "unit": "Đĩa",
    "price": 420000
  },
  {
    "category": "Cá hồi",
    "name": "Nướng",
    "unit": "Đĩa",
    "price": 420000
  },
  {
    "category": "Cá hồi",
    "name": "canh chua",
    "unit": "Bát",
    "price": 170000
  },
  {
    "category": "Cá hồi",
    "name": "cháo",
    "unit": "Bát",
    "price": 170000
  },
  {
    "category": "Cá lăng",
    "name": "cá lăng hấp xì dầu",
    "unit": "Kg",
    "price": 320000
  },
  {
    "category": "Cá lăng",
    "name": "hấp, nướng, rang muối, lòng xào dưa, canh chua",
    "unit": "Kg",
    "price": 320000
  },
  {
    "category": "Cá tầm",
    "name": "Cá tầm hấp Quảng Đông",
    "unit": "Kg",
    "price": 500000
  },
  {
    "category": "Cá tầm",
    "name": "Cá tầm phi lê rang muối",
    "unit": "Kg",
    "price": 500000
  },
  {
    "category": "Cá tầm",
    "name": "hấp, nướng, rang muối, cháo, canh chua (Ngoài ra: om chuối đậu, nộm)",
    "unit": "Kg",
    "price": 500000
  },
  {
    "category": "Cá chép",
    "name": "Cá chép om dưa",
    "unit": "Con",
    "price": 350000
  },
  {
    "category": "Cá chép",
    "name": "Cá chép hấp xì dầu",
    "unit": "Con",
    "price": 350000
  },
  {
    "category": "cá diêu hồng",
    "name": "Cá diêu hồng hấp xì dầu",
    "unit": "Con",
    "price": 300000
  },
  {
    "category": "Mực",
    "name": "Mực ống xào ngũ sắc",
    "unit": "Đĩa",
    "price": 350000
  },
  {
    "category": "Mực",
    "name": "Mực ống hấp",
    "unit": "Đĩa",
    "price": 350000
  },
  {
    "category": "Mực",
    "name": "Mực nướng mọi",
    "unit": "Đĩa",
    "price": 350000
  },
  {
    "category": "Mực",
    "name": "Mực chiên xù",
    "unit": "Đĩa",
    "price": 350000
  },
  {
    "category": "Mực",
    "name": "mực chiên bơ tỏi",
    "unit": "Đĩa",
    "price": 350000
  },
  {
    "category": "Mực",
    "name": "Mực trứng",
    "unit": "Đĩa",
    "price": 450000
  },
  {
    "category": "Chả mực",
    "name": "Chả mực Hạ Long",
    "unit": "Đĩa",
    "price": 350000
  },
  {
    "category": "Nem hải sản",
    "name": "Nem hải sản",
    "unit": "Đĩa",
    "price": 230000
  },
  {
    "category": "Nem hải sản",
    "name": "Khoai môn kẹp thịt",
    "unit": "Đĩa",
    "price": 170000
  },
  {
    "category": "Nem hải sản",
    "name": "Chả vịt",
    "unit": "Đĩa",
    "price": 170000
  },
  {
    "category": "Bò fuji",
    "name": "Bò Fuji bít tết",
    "unit": "Suất",
    "price": 330000
  },
  {
    "category": "trâu, bò bê",
    "name": "Bò hầm nấm đông trùng + bánh mỳ",
    "unit": "Bát",
    "price": 280000
  },
  {
    "category": "trâu, bò bê",
    "name": "Bê tái chanh",
    "unit": "Đĩa",
    "price": 200000
  },
  {
    "category": "trâu, bò bê",
    "name": "Trâu, bò, bê xào/ hấp cuốn cải",
    "unit": "Đĩa",
    "price": 200000
  },
  {
    "category": "trâu, bò bê",
    "name": "Bò xào lúc lắc",
    "unit": "Đĩa",
    "price": 220000
  },
  {
    "category": "trâu, bò bê",
    "name": "Trâu xào tiêu xanh bản gang",
    "unit": "Đĩa",
    "price": 220000
  },
  {
    "category": "trâu, bò bê",
    "name": "Xào măng tây, măng trúc",
    "unit": "Đĩa",
    "price": 220000
  },
  {
    "category": "trâu, bò bê",
    "name": "Đuôi bò hấp",
    "unit": "Đĩa",
    "price": 230000
  },
  {
    "category": "trâu, bò bê",
    "name": "Đuôi bò hầm",
    "unit": "Bát",
    "price": 300000
  },
  {
    "category": "Dê",
    "name": "Tiết canh dê",
    "unit": "Bát",
    "price": 25000
  },
  {
    "category": "Dê",
    "name": "Dê xào lăn",
    "unit": "Đĩa",
    "price": 220000
  },
  {
    "category": "Dê",
    "name": "Dê nướng",
    "unit": "Đĩa",
    "price": 220000
  },
  {
    "category": "Dê",
    "name": "Dê hấp",
    "unit": "Đĩa",
    "price": 220000
  },
  {
    "category": "Dê",
    "name": "Dê tái chanh",
    "unit": "Đĩa",
    "price": 220000
  },
  {
    "category": "Dê",
    "name": "Dê hầm thuốc bắc",
    "unit": "Bát",
    "price": 300000
  },
  {
    "category": "Dê",
    "name": "Cháo dê",
    "unit": "Bát",
    "price": 100000
  },
  {
    "category": "Dê",
    "name": "Lẩu dê nhừ",
    "unit": "Kg",
    "price": 650000
  },
  {
    "category": "Dê",
    "name": "Lẩu dê nhúng",
    "unit": "Kg",
    "price": 650000
  },
  {
    "category": "Lợn rừng",
    "name": "Lợn rừng xào măng",
    "unit": "Đĩa",
    "price": 200000
  },
  {
    "category": "ngựa",
    "name": "Thịt ngựa xào Tây Bắc",
    "unit": "Đĩa",
    "price": 250000
  },
  {
    "category": "Chân giò",
    "name": "Chân giò hầm kiểu Đức + bánh mỳ",
    "unit": "Cái",
    "price": 300000
  },
  {
    "category": "Chân giò",
    "name": "Chân giò hầm hạt sen đông trùng",
    "unit": "Cái",
    "price": 300000
  },
  {
    "category": "ba ba",
    "name": "Baba trơn hầm rượu vang đỏ",
    "unit": "Kg",
    "price": 750000
  },
  {
    "category": "Ba ba trơn",
    "name": "rang muối, om chuối đậu, hầm thuốc bắc, nướng",
    "unit": "Kg",
    "price": 700000
  },
  {
    "category": "Ốc nhồi",
    "name": "Ốc nhồi hấp gừng",
    "unit": "Đĩa",
    "price": 200000
  },
  {
    "category": "Sườn heo",
    "name": "Sườn heo sốt BBQ",
    "unit": "Đĩa",
    "price": 250000
  },
  {
    "category": "Sườn heo",
    "name": "Sườn xào chua ngọt",
    "unit": "Đĩa",
    "price": 250000
  },
  {
    "category": "Khâu nhục",
    "name": "Khâu nhục Lạng Sơn",
    "unit": "Đĩa",
    "price": 250000
  },
  {
    "category": "Nhím",
    "name": "hấp, nướng, xào lăn, cháy tỏi, canh lòng đắng, tiết canh, canh xương 1kg",
    "unit": "Kg",
    "price": 800000
  },
  {
    "category": "Dúi",
    "name": "Hấp, nướng, xào lăn, Om 1kg",
    "unit": "KG",
    "price": 1000000
  },
  {
    "category": "Lợn rừng",
    "name": "Tiết canh, lòng lợn, xào lăn, nướng, nhựa mận, hấp, tái thính, canh xương, cháo",
    "unit": "mâm",
    "price": 1900000
  },
  {
    "category": "Lợn mán",
    "name": "Tiết canh, hấp, xào lăn, giả cầy, nướng, lòng dồi, tái thính, cháo, canh xương",
    "unit": "Mâm",
    "price": 1800000
  },
  {
    "category": "Thịt lợn",
    "name": "Thịt ba chỉ rang cháy cạnh",
    "unit": "Đĩa",
    "price": 100000
  },
  {
    "category": "Món nộm",
    "name": "Nộm bắp bò bóp thấu",
    "unit": "Đĩa",
    "price": 200000
  },
  {
    "category": "Món nộm",
    "name": "Nộm ngó sen tôm thịt",
    "unit": "Đĩa",
    "price": 120000
  },
  {
    "category": "Món nộm",
    "name": "Nộm tai hoa chuối",
    "unit": "Đĩa",
    "price": 100000
  },
  {
    "category": "Món nộm",
    "name": "nộm thập cẩm",
    "unit": "Đĩa",
    "price": 70000
  },
  {
    "category": "Món salat",
    "name": "Salat hoa quả",
    "unit": "Đĩa",
    "price": 120000
  },
  {
    "category": "Món salat",
    "name": "Salat rau sốt mè rang",
    "unit": "Đĩa",
    "price": 80000
  },
  {
    "category": "Món salat",
    "name": "Salat thăn ngỗng rau mầm",
    "unit": "Đĩa",
    "price": 200000
  },
  {
    "category": "củ quả",
    "name": "Củ quả chấm kho quẹt",
    "unit": "Đĩa",
    "price": 110000
  },
  {
    "category": "củ quả",
    "name": "Củ quả luộc chấm vừng đĩa vừa",
    "unit": "Đĩa",
    "price": 60000
  },
  {
    "category": "củ quả",
    "name": "Củ quả luộc chấm vừng đĩa to",
    "unit": "Đĩa",
    "price": 80000
  },
  {
    "category": "Rau",
    "name": "Cải thảo xào nấm",
    "unit": "Đĩa",
    "price": 70000
  },
  {
    "category": "Rau",
    "name": "Cải chíp sốt nấm",
    "unit": "Đĩa",
    "price": 70000
  },
  {
    "category": "Rau",
    "name": "Rau lang xào tỏi",
    "unit": "Đĩa",
    "price": 70000
  },
  {
    "category": "Xôi",
    "name": "Xôi Hoàng Phố (Ruốc hành để riêng",
    "unit": "Đĩa",
    "price": 100000
  },
  {
    "category": "Xôi",
    "name": "Xôi Xéo hạt sen",
    "unit": "Đĩa",
    "price": 120000
  },
  {
    "category": "Xôi",
    "name": "Xôi xéo - ruốc",
    "unit": "Đĩa",
    "price": 100000
  },
  {
    "category": "Xôi",
    "name": "Xôi ruốc",
    "unit": "Đĩa",
    "price": 100000
  },
  {
    "category": "Xôi",
    "name": "Xôi ngô dừa",
    "unit": "Đĩa",
    "price": 100000
  },
  {
    "category": "Xôi",
    "name": "Xôi chim thường",
    "unit": "Đĩa",
    "price": 120000
  },
  {
    "category": "Xôi",
    "name": "Xôi chim đốt",
    "unit": "Đĩa",
    "price": 140000
  },
  {
    "category": "Canh",
    "name": "Canh chua mọc thả nấm",
    "unit": "Bát",
    "price": 100000
  },
  {
    "category": "Canh",
    "name": "Canh bóng thập cẩm",
    "unit": "Bát",
    "price": 130000
  },
  {
    "category": "Canh",
    "name": "Canh sườn nấu chua dọc mùng",
    "unit": "Bát",
    "price": 100000
  },
  {
    "category": "Canh",
    "name": "Canh măng móng giò",
    "unit": "Bát",
    "price": 100000
  },
  {
    "category": "Canh",
    "name": "Canh ngao chua/ cải",
    "unit": "Bát",
    "price": 100000
  },
  {
    "category": "Canh",
    "name": "Canh chua thịt",
    "unit": "Bát",
    "price": 100000
  },
  {
    "category": "Canh",
    "name": "Canh cua cà",
    "unit": "Bát",
    "price": 80000
  },
  {
    "category": "Canh",
    "name": "Canh cải thịt",
    "unit": "Bát",
    "price": 80000
  },
  {
    "category": "Soup",
    "name": "Soup gà ngô non",
    "unit": "Set",
    "price": 170000
  },
  {
    "category": "Soup",
    "name": "Soup hải sản",
    "unit": "Set",
    "price": 230000
  },
  {
    "category": "Soup",
    "name": "Soup hải sản bào ngư đông trùng",
    "unit": "Set",
    "price": 280000
  },
  {
    "category": "Soup",
    "name": "Soup cua",
    "unit": "Bát",
    "price": 55000
  },
  {
    "category": "Soup",
    "name": "Soup bào ngư nguyên con",
    "unit": "Bát",
    "price": 135000
  },
  {
    "category": "Món phụ",
    "name": "Ngô chiên giòn",
    "unit": "Đĩa",
    "price": 70000
  },
  {
    "category": "Món phụ",
    "name": "Khoai lệ phố",
    "unit": "Đĩa",
    "price": 70000
  },
  {
    "category": "Món phụ",
    "name": "Khoai lang chiên",
    "unit": "Đĩa",
    "price": 70000
  },
  {
    "category": "Món phụ",
    "name": "Khoai kén",
    "unit": "Đĩa",
    "price": 70000
  },
  {
    "category": "Món phụ",
    "name": "Đậu sốt cà chua",
    "unit": "Đĩa",
    "price": 60000
  },
  {
    "category": "Món phụ",
    "name": "Trứng rán",
    "unit": "Đĩa",
    "price": 60000
  },
  {
    "category": "Món phụ",
    "name": "Khoai tây chiên",
    "unit": "Đĩa",
    "price": 80000
  },
  {
    "category": "Tráng miệng",
    "name": "Bưởi da xanh",
    "unit": "Đĩa",
    "price": 120000
  },
  {
    "category": "Tráng miệng",
    "name": "Dưa hấu/quýt/nhãn",
    "unit": "Đĩa",
    "price": 60000
  },
  {
    "category": "Tráng miệng",
    "name": "Dưa vàng",
    "unit": "Đĩa",
    "price": 80000
  },
  {
    "category": "Tráng miệng",
    "name": "Sữa chua",
    "unit": "Hộp",
    "price": 11000
  },
  {
    "category": "Cơm",
    "name": "Cơm trắng",
    "unit": "Đĩa",
    "price": 30000
  },
  {
    "category": "Cơm",
    "name": "cơm rang hải sản",
    "unit": "Đĩa",
    "price": 180000
  },
  {
    "category": "Cơm",
    "name": "Cơm rang dưa bò",
    "unit": "Đĩa",
    "price": 120000
  },
  {
    "category": "Cơm",
    "name": "Cơm rang thập cẩm",
    "unit": "Đĩa",
    "price": 100000
  },
  {
    "category": "Cơm",
    "name": "Cơm rang trúng",
    "unit": "Đĩa",
    "price": 70000
  },
  {
    "category": "Cơm",
    "name": "Mỳ xào hải sản",
    "unit": "Đĩa",
    "price": 180000
  },
  {
    "category": "Cơm",
    "name": "Mỳ xào bò",
    "unit": "Đĩa",
    "price": 100000
  },
  {
    "category": "Bia, nước",
    "name": "Bia Hà nội trắng",
    "unit": "Lon",
    "price": 22000
  },
  {
    "category": "Bia, nước",
    "name": "Bia Sài gòn",
    "unit": "Lon",
    "price": 22000
  },
  {
    "category": "Bia, nước",
    "name": "Bia Tiger",
    "unit": "Lon",
    "price": 28000
  },
  {
    "category": "Bia, nước",
    "name": "Bia Haniken",
    "unit": "Lon",
    "price": 28000
  },
  {
    "category": "Bia, nước",
    "name": "Nước ngọt",
    "unit": "Lon",
    "price": 15000
  },
  {
    "category": "Bia, nước",
    "name": "Nước khoáng",
    "unit": "Chai",
    "price": 10000
  }
];

// N8N Webhook URL - REPLACE WITH YOUR ACTUAL WEBHOOK URL
const N8N_WEBHOOK_URL = 'https://n8nhosting-72225366.phoai.vn/webhook-test/order';
