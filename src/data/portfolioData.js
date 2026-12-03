export const profile = {
  avatar: '/images/bd21315bd45eef9a1cef6a88e3c63934.jpg',
  handle: '@VyPham',
  brandHandle: '@VyPham.Dev',
  fullName: 'VY PHAM',
  birthDate: 'xx.03.200x',
  location: 'TP. Hồ Chí Minh',
  education: 'CD CNTT',
  taglineLine1: 'Kể chuyện bằng MÈO ,',
  taglineLine2: 'định hình tương lai bằng thiết kế.',
  bio: 'Sinh viên chuyên ngành Công nghệ Thông tin với niềm đam mê xây dựng giao diện web hiện đại và trải nghiệm người dùng mượt mà. Kết hợp nền tảng tư duy lập trình (HTML/CSS, JavaScript, React) cùng gu thẩm mỹ sáng tạo, mình luôn hướng tới những sản phẩm số trực quan, tối ưu hiệu năng và dễ sử dụng.',
  targetRole: 'Lập trình Web (Fullstack) & UI/UX',
  phone: '0912 345 678',
  email: 'vyp0951@gmail.com',
  yearRange: '2024–2026',
  experiences: [
    {
      company: 'Dự Án Thực Hành & Đồ Án Web',
      role: 'Frontend Developer (React / Vite)',
      period: '2025 – Hiện tại',
      summary:
        'Xây dựng các website tương tác chuẩn responsive bằng React, HTML5/CSS3 và JavaScript; thiết kế giao diện thân thiện, tích hợp API và tối ưu tốc độ tải trang trên cả máy tính lẫn điện thoại.',
    },
    {
      company: 'CLB Tin Học & Thiết Kế Giao Diện',
      role: 'Thành viên Ban Kỹ Thuật & UI',
      period: '2024 – 2025',
      summary:
        'Tham gia thiết kế wireframe trên Figma, cắt giao diện web cho các sự kiện sinh viên và hỗ trợ kiểm thử giao diện, giúp nâng cao kỹ năng làm việc nhóm theo quy trình Git/GitHub.',
    },
  ],
};

export const categories = [
  { id: 'all', label: 'Tất Cả' },
  { id: 'php', label: 'PHP Web' },
  { id: 'backend', label: 'React & Backend' },
];

export const projects = [
  {
    id: 'velora-skincare-php',
    title: 'VELORA — Website Mỹ Phẩm Thiên Nhiên',
    category: 'php',
    categoryLabel: 'PHP Web',
    year: '2025',
    image: '/images/102621.png',
    client: 'Đồ Án Thương Mại Điện Tử',
    tools: ['PHP', 'MySQL', 'HTML/CSS', 'JavaScript'],
    colors: ['#1f2a22', '#e8e4dc', '#7d8c75', '#141414'],
    summary:
      'Website bán hàng mỹ phẩm chăm sóc da phát triển bằng PHP theo mô hình MVC. Tích hợp đầy đủ tìm kiếm sản phẩm, giỏ hàng, danh sách yêu thích và quản lý tài khoản người dùng trên giao diện tối giản sang trọng.',
  },
  {
    id: 'burgerhouse-pos',
    title: 'BurgerHouse — Hệ Thống Quản Lý Cửa Hàng & POS',
    category: 'backend',
    categoryLabel: 'React & Backend',
    year: '2026',
    image: '/images/005432.png',
    client: 'Dự Án Fullstack Web',
    tools: ['React', 'JavaScript', 'Node.js', 'MongoDB'],
    colors: ['#1a1c20', '#4f7cff', '#f59e0b', '#10b981'],
    summary:
      'Hệ thống quản trị nhà hàng thức ăn nhanh với giao diện React – JavaScript kết nối dữ liệu thời gian thực từ MongoDB. Hỗ trợ tạo đơn tại quầy (POS), quản lý thực đơn, kho nguyên liệu, phân quyền nhân sự và thống kê doanh thu.',
  },
  {
    id: 'giadung-store-php',
    title: 'GiaDụng — Website Bán Đồ Gia Dụng Thông Minh',
    category: 'php',
    categoryLabel: 'PHP Web',
    year: '2025',
    image: '/images/152355.png',
    client: 'Dự Án Web PHP',
    tools: ['PHP', 'MySQL', 'HTML/CSS', 'JavaScript'],
    colors: ['#8ec5e8', '#1d4ed8', '#f8fafc', '#1e293b'],
    summary:
      'Trang thương mại điện tử kinh doanh thiết bị nhà bếp & gia dụng chính hãng xây dựng bằng PHP. Hỗ trợ lọc và tìm kiếm sản phẩm, giỏ hàng, tính năng điểm danh nhận quà cùng hộp thoại trợ lý tư vấn trực tuyến.',
  },
  {
    id: 'daboo-ingredients-php',
    title: 'DaBoo — Website Nguyên Liệu Pha Chế',
    category: 'php',
    categoryLabel: 'PHP Web',
    year: '2025',
    image: '/images/102819.png',
    client: 'Dự Án Web PHP',
    tools: ['PHP', 'MySQL', 'HTML/CSS', 'JavaScript'],
    colors: ['#e52d27', '#ff6a00', '#fff7f0', '#18181b'],
    summary:
      'Website phân phối nguyên liệu pha chế (cốt trà, cà phê, syrup) phát triển trên nền tảng PHP & MySQL. Tích hợp danh mục sản phẩm, khu vực khuyến mãi Hot Deal, blog chia sẻ, giỏ hàng và đăng ký/đăng nhập thành viên.',
  },
];
