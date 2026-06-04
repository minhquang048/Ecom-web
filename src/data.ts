/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Review } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'P001',
    name: 'Premium Oversized T-Shirt',
    category: 'clothing',
    categoryVietnamese: 'Quần áo',
    price: 399000,
    shortDescription: 'Áo thun form rộng chất liệu cotton 100%, phong cách tối giản, phù hợp mặc hàng ngày.',
    longDescription: 'Phiên bản cải tiến hoàn hảo cho phong cách thường nhật. Áo thun Oversized từ Maison Modern được chế tác từ dòng vải 100% cotton dệt kim dày dặn chuẩn định lượng dầy, bền màu và chống xù tốt. Phom dáng suông rộng phóng khoáng, vai trễ sành điệu giúp chuyển động linh hoạt tối đa.',
    image: 'https://picsum.photos/600/800?random=1',
    secondaryImages: [
      'https://picsum.photos/600/800?random=11',
      'https://picsum.photos/600/800?random=12'
    ],
    stars: 4.8,
    stock: 125,
    isFeatured: true,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Trắng Trơn', hex: '#FFFFFF' },
      { name: 'Đen Obsidian', hex: '#111111' },
      { name: 'Xám Sương', hex: '#9CA3AF' }
    ],
    material: '100% Cotton hữu cơ cao cấp dệt sợi chải kỹ.',
    instructions: 'Có thể giặt máy bằng nước lạnh với chế độ giặt nhẹ. Không dùng thuốc tẩy mạnh. Phơi khô trong bóng râm.'
  },
  {
    id: 'P002',
    name: 'Classic Linen Shirt',
    category: 'outfits',
    categoryVietnamese: 'Trang phục',
    price: 699000,
    shortDescription: 'Áo sơ mi linen cao cấp, thoáng mát, phù hợp đi làm hoặc đi chơi.',
    longDescription: 'Sự thoải mái và phong thái lịch thiệp giao thoa trong chiếc sơ mi Classic Linen. Sở hữu sớ vải lanh nhập khẩu cao cấp mềm mại với làn da, thoáng khí tuyệt đối. Thiết kế cổ bẻ cổ điển tối giản dễ phối cùng quần chinos hay short dài lướt phố.',
    image: 'https://picsum.photos/600/800?random=2',
    secondaryImages: [
      'https://picsum.photos/600/800?random=21',
      'https://picsum.photos/600/800?random=22'
    ],
    stars: 4.7,
    stock: 85,
    isFeatured: true,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Trắng Linen', hex: '#FDFBF7' },
      { name: 'Xanh Navy', hex: '#1E293B' }
    ],
    material: '100% Sợi linen tự nhiên chất lượng cao.',
    instructions: 'Khuyên dùng giặt tay nước mát hoặc giặt máy chế độ nhẹ nhàng trong túi giặt. Ủi hơi nước ở nhiệt độ thích hợp.'
  },
  {
    id: 'P003',
    name: 'Urban Crossbody Bag',
    category: 'accessories',
    categoryVietnamese: 'Phụ kiện',
    price: 549000,
    shortDescription: 'Túi đeo chéo thiết kế hiện đại, chống nước nhẹ, nhiều ngăn tiện dụng.',
    longDescription: 'Đồng hành thông minh cho nhịp sống thành thị sôi nổi. Chiếc túi đeo chéo Urban Crossbody được tối ưu hoá không gian sử dụng với nhiều ngăn zip bảo mật tiện dụng. Bề mặt vải chống trượt nước nhẹ giúp bảo vệ an toàn cho các thiết bị điện tử bên trong.',
    image: 'https://picsum.photos/600/800?random=3',
    secondaryImages: [
      'https://picsum.photos/600/800?random=31',
      'https://picsum.photos/600/800?random=32'
    ],
    stars: 4.9,
    stock: 62,
    isFeatured: true,
    sizes: ['One Size'],
    colors: [
      { name: 'Đen Matte', hex: '#1C1C1C' },
      { name: 'Xám Đô Thị', hex: '#6B7280' }
    ],
    material: 'Vải Polyester mật độ cao trượt nước, khoá kéo chống rỉ.',
    instructions: 'Lau sạch nhẹ nhàng bằng bọt biển hoặc tay khăn ẩm khi dính bẩn. Không ngâm giặt sấy trong máy giặt.'
  },
  {
    id: 'P004',
    name: 'Relaxed Fit Chinos',
    category: 'outfits',
    categoryVietnamese: 'Trang phục',
    price: 799000,
    shortDescription: 'Quần chinos form relaxed fit, co giãn nhẹ, phù hợp phong cách smart casual.',
    longDescription: 'Tinh hoa của thời trang phong cách Smart Casual. Chiếc quần Chinos relaxed fit mang lại diện mạo chỉn chu gọn gàng nhưng vẫn đảm bảo sự dễ chịu tuyệt đối nhờ nấc dãn nhẹ của chất vải cotton twill chọn lọc.',
    image: 'https://picsum.photos/600/800?random=4',
    secondaryImages: [
      'https://picsum.photos/600/800?random=41',
      'https://picsum.photos/600/800?random=42'
    ],
    stars: 4.6,
    stock: 73,
    isFeatured: false,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Be Chino', hex: '#D6C7AE' },
      { name: 'Xanh Olive', hex: '#4F5E4E' }
    ],
    material: '97% Cotton Twill, 3% Spandex tạo độ co giãn dẻo dai.',
    instructions: 'Giặt máy lộn ngược mặt trong với xà phòng nhẹ. Tránh là ủi bề mặt vải ở mức nhiệt quá cao.'
  },
  {
    id: 'P005',
    name: 'Minimalist Leather Belt',
    category: 'accessories',
    categoryVietnamese: 'Phụ kiện',
    price: 349000,
    shortDescription: 'Thắt lưng da tổng hợp cao cấp, khóa kim loại tối giản, dễ phối đồ.',
    longDescription: 'Điểm nhấn tinh tế định hình mọi set trang phục của quý ông thanh lịch. Thắt lưng da tối giản đẽo gọt thanh mảnh từ dải da bò vi sợi bền chắc, đi kèm khóa hợp kim inox sơn phủ mờ chống xước.',
    image: 'https://picsum.photos/600/800?random=5',
    secondaryImages: [
      'https://picsum.photos/600/800?random=51',
      'https://picsum.photos/600/800?random=52'
    ],
    stars: 4.5,
    stock: 110,
    isFeatured: false,
    sizes: ['One Size'],
    colors: [
      { name: 'Nâu Cổ Điển', hex: '#4B382A' },
      { name: 'Đen Đêm', hex: '#1C1C1C' }
    ],
    material: 'Da Microfiber sinh học cao cấp, khóa kim loại chống rỉ mạ điện.',
    instructions: 'Tránh ngâm nước thời gian dài hoặc tiếp xúc chất tẩy mạnh. Dành riêng lau bằng sáp dưỡng nếu bị bẩn mốc.'
  }
];

export const INITIAL_REVIEWS: Record<string, Review[]> = {
  'P001': [
    { id: 'rev-1', author: 'Quốc Việt', rating: 5, comment: 'Chất vải thun dày dặn sờ sướng dã man, phom oversized mặc rủ bao ngầu tôn dáng cực!', date: '2026-05-18' },
    { id: 'rev-2', author: 'Khánh An', rating: 4.5, comment: 'Đường may giấu tinh tế, cổ áo đan khít không bị dão sau khi giặt máy lần đầu.', date: '2026-05-22' }
  ],
  'P002': [
    { id: 'rev-3', author: 'Duy Minh', rating: 5, comment: 'Linen mặc cực mát đi biển hay đi cà phê cực kỳ lịch sự thanh thoát dáng dấp.', date: '2026-05-15' }
  ],
  'P003': [
    { id: 'rev-4', author: 'Hương Giang', rating: 5, comment: 'Túi nhỏ dẹt nhưng để vừa điện thoại sạc dự phòng sướng dã man, chống nước nhẹ đi mưa yên tâm.', date: '2026-05-25' }
  ]
};

export const BRAND_STORY = {
  title: 'Maison Modern',
  subtitle: 'Thái độ thanh lịch – Ngôn ngữ tối giản',
  paragraphs: [
    'Khởi nguồn từ mong muốn kiến tạo nên những tác phẩm may mặc vượt thời gian, Maison Modern theo đuổi triết lý thời trang tối giản nhưng thấm đượm linh hồn đương đại. Chúng tôi tin rằng, trang phục không đơn thuần là thứ khoác lên người mà là tấm gương phản chiếu khí chất nguyên bản nhất cá nhân quý phái.',
    'Từng thớ vải tự nhiên như Linen lanh tinh tuyển, tơ satin mượt rũ hay da thuần chay cao cấp đều được chuẩn hóa khắt khe. Kết hợp cùng những nhát cắt tinh nhạy, từng đường kim mũi chỉ là cam kết đồng hành bền bỉ đầy tự ái của thương hiệu.'
  ]
};

export const POLICIES_TEXT = {
  shipping: {
    title: 'Chính sách Vận chuyển',
    lastUpdated: 'Cập nhật lần cuối: Tháng 06, 2026',
    content: [
      'Maison Modern cung cấp dịch vụ giao hàng tận nơi trên toàn quốc (Tất cả 63 tỉnh thành Việt Nam), hỗ trợ đầy đủ thanh toán COD hoặc chuyển khoản bảo mật tiện dụng.',
      'Thời gian vận chuyển dự kiến:\n- Khu vực nội thành TP.HCM và Hà Nội: 1 - 2 ngày làm việc.\n- Khu vực trung tâm tỉnh/thành khác: 2 - 4 ngày làm việc.\n- Các tuyến huyện, xã vùng sâu vùng xa: 3 - 5 ngày làm việc.',
      'Phí vận chuyển đồng giá ưu việt:\n- Đồng giá 30.000₫ cho tất cả đơn hàng.\n- Miễn phí vận chuyển (FREESHIP) tuyệt đối đối với tất cả đơn hàng có tổng giá trị thanh toán từ 1.000.000₫ trở lên.',
      'Quý khách được quyền đồng kiểm (kiểm tra ngoại quan, mẫu mã, kích thước sản phẩm) cùng nhân viên giao hàng trước khi nhận hoặc thanh toán phí thu hộ.'
    ]
  },
  refund: {
    title: 'Chính sách Đổi trả',
    lastUpdated: 'Cập nhật lần cuối: Tháng 06, 2026',
    content: [
      'Chúng tôi thấu hiểu việc mua sắm thời trang trực tuyến đôi khi có sự chưa vừa vặn, Maison Modern tự hào hỗ trợ chính sách đổi trả hoàn toàn miễn phí trong vòng 07 ngày kể từ ngày quý khách ký nhận đơn hàng thành công.',
      'Điều kiện sản phẩm đổi trả hàng hóa:\n- Sản phẩm còn nguyên tem mác treo, khoá bảo vệ niêm phong gốc của thương hiệu.\n- Sản phẩm chưa qua giặt là, tẩy sửa, không bị bám mùi lạ (vòng hoa, mồ hôi, nước hoa) hay dính vệt phấn trang điểm.\n- Có biên nhận hóa đơn mua sắm hoặc bằng chứng đặt hàng trên hệ thống.',
      'Phương thức thực hiện:\n- Bước 1: Quý khách liên hệ Hotline (+84) 900-MODERN hoặc Box chat để thông báo nhu cầu đổi size/màu/mẫu.\n- Bước 2: Maison Modern sẽ gửi đơn vị bưu tá mang hàng mới đến đổi trực tiếp tại nhà đồng thời thu hồi lại mặt hàng cũ của quý khách (Giao dịch Đổi đồng kiểm tại chỗ tiện lợi khép kín).'
    ]
  },
  warranty: {
    title: 'Chính sách Bảo hành',
    lastUpdated: 'Cập nhật lần cuối: Tháng 06, 2026',
    content: [
      'Mọi tác phẩm thời trang từ Maison Modern đều mang trong mình cam kết tối cao về độ hoàn thiện cơ khí tinh xảo.',
      'Chế độ bảo hành trọn đời sửa chữa chỉ thêu đứt gãy, sứt chỉ, tuột nút, lỗi dây khoá kéo kim loại cho toàn bộ áo blazer, quần tây, đầm lụa.',
      'Bảo hành đổi trả miễn phí ngay lập tức trong 30 ngày đầu tiên nếu xảy ra các lỗi hư hỏng vật lý từ gốc vải của xưởng chế tác (Rạn sớ vải, xước lụa tự nhiên khi chưa sử dụng).',
      'Lưu ý: Thời gian xử lý sửa chữa bảo hành kéo dài từ 5 - 7 ngày làm việc. Quý khách vui lòng làm sạch sản phẩm trước khi gửi về trung tâm bảo hành.'
    ]
  },
  privacy: {
    title: 'Chính sách Bảo mật',
    lastUpdated: 'Cập nhật lần cuối: Tháng 06, 2026',
    content: [
      'Sự bảo vệ riêng tư cá nhân và dữ liệu số của khách hàng là ưu tiên tuyệt mật tại Maison Modern.',
      'Mục đích thu thập thông tin:\n- Chúng tôi thu thập họ tên, số điện thoại, email và địa chỉ giao hàng chỉ nhằm mục đích ghi nhận đơn hàng, gửi thông tin xác nhận và vận hành bưu gửi.\n- Tuyệt đối không chia sẻ, nhượng quyền thương mại hay mua bán bất kỳ tệp dữ liệu khách hàng nào cho bên thứ ba vì bất luận mục tiêu gì.',
      'Hệ thống lưu trữ bảo mật:\n- Mọi thông tin thẻ thanh toán trực tuyến đều được mã hoá tiêu chuẩn quốc tế và chuyển đi trực tiếp không lưu dấu vết ở hệ thống máy chủ thương hiệu.\n- Quý khách có quyền yêu cầu trích xuất toàn bộ dữ liệu lịch sử hoặc xóa vĩnh viễn tài khoản khỏi bộ nhớ bất cứ lúc nào.'
    ]
  }
};
