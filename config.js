/**
 * Tùy chỉnh toàn bộ nội dung tờ báo chúc mừng sinh nhật tại đây.
 * Sau khi chỉnh sửa, commit & push lên GitHub để cập nhật trang GitHub Pages.
 */
window.HPBD_CONFIG = {
  recipientName: "Diệu Hiền",
  newspaperName: "NHẬT BÁO SINH NHẬT",
  issueNumber: "SỐ ĐẶC BIỆT • NO. 01",
  topBadge: "HAPPY BIRTHDAY • Diệu Hiền",
  dateLabel: "THỨ BẢY, 19/12/2026",
  // Đặt true để niêm phong & đếm ngược tới unlockDate; đặt false để mở khóa xem trước tự do
  lockEnabled: true,
  // Thời điểm mở khóa tờ báo (theo giờ Việt Nam +07:00)
  unlockDate: "2026-12-19T00:00:00+07:00",
  unlockDateDisplay: "19/12/2026",
  // Thêm ?preview=trieu vào cuối URL để chủ sở hữu xem trước nội dung trước ngày mở khóa
  previewKey: "trieu",
  // (Tùy chọn) Dán URL Google Apps Script / API JSON nếu muốn đồng bộ lời chúc giữa nhiều thiết bị
  wishesEndpoint: "https://script.google.com/macros/s/AKfycbw_79kbjvsHMvLXdfs7nbVGrmZ-Qa9udmyFnlt_tXgcLYRxr_-Qk_Q53Jbt9l6O-qLzIQ/exec",
  // Danh sách lời chúc có sẵn (hiển thị cùng lời chúc bạn bè gửi trên trang bìa)
  friendWishes: [],

  introHeadline: "TIN ĐẶC BIỆT: ẤN BẢN SINH NHẬT DÀNH RIÊNG CHO Diệu Hiền",
  introSubtitle:
    "Số báo kỷ niệm đặc biệt đang được niêm phong tại tòa soạn và sẽ chính thức phát hành đúng ngày 19/12/2026.",

  heroHeadline: "CHÚC MỪNG SINH NHẬT Diệu Hiền — TUỔI MỚI RỰC RỠ & BÌNH AN!",
  heroLead:
    "Ấn phẩm ghi nhận khoảnh khắc bước sang tuổi mới thật nhiều sức khỏe, niềm vui, công việc hanh thông và chạm tới mọi điều mơ ước.",

  // Số lượng nến trên bánh kem (khuyên dùng 3 - 7 cây cho cân đối)
  candleCount: 5,

  // Nội dung bài viết trang nhất (mỗi phần tử là một đoạn văn)
  letterParagraphs: [
    "Gửi Diệu Hiền — nhân vật chính của số báo đặc biệt hôm nay! 🎉",
    "Thêm một tuổi mới, chúc bạn luôn giữ vững ngọn lửa nhiệt huyết, tinh thần lạc quan và tìm thấy thật nhiều niềm vui giản dị trong từng ngày trôi qua.",
    "Mong rằng mọi dự định sắp tới của Diệu Hiền đều thuận buồm xuôi gió, công việc suôn sẻ, sức khỏe dồi dào và xung quanh luôn có những người thật lòng yêu thương, đồng hành.",
    "Đừng quên nhắm mắt lại, thổi nến trên trang nhất và gửi gắm một điều ước thật đẹp cho hành trình phía trước nhé!"
  ],
  signature: "Thân mến,\nBan Biên Tập • From Triệu",

  // Chuyên mục "Quẻ vui đầu ngày"
  randomWishes: [
    { emoji: "☀️", text: "Dự báo tuổi mới: Nắng đẹp quanh năm, ngày nào cũng có lý do để mỉm cười!" },
    { emoji: "🚀", text: "Tin nóng: Mọi kế hoạch và mục tiêu của Diệu Hiền đều đang tăng tốc thuận lợi!" },
    { emoji: "🍀", text: "Chỉ số may mắn đạt 100%: Bình an ở lại, muộn phiền tự động rời trang!" },
    { emoji: "💼", text: "Sự nghiệp thăng hoa, ý tưởng dồi dào, làm đâu thắng đó!" },
    { emoji: "🎁", text: "Gặp đúng người, đúng thời điểm và nhận thật nhiều niềm vui bất ngờ!" },
    { emoji: "☕", text: "Giữa những ngày bận rộn vẫn luôn có những khoảng lặng thật chill và ấm áp!" },
    { emoji: "💰", text: "Bản tin tài lộc: Ví tiền dày thêm từng ngày, thích gì mua nấy không cần nhìn giá!" },
    { emoji: "✈️", text: "Chuyên mục du lịch: Năm nay tha hồ đi đây đi đó, check-in những nơi mình hằng mơ!" },
    { emoji: "🌸", text: "Sức khỏe dồi dào, ngủ ngon mỗi tối, sáng dậy luôn rạng rỡ và tràn đầy năng lượng!" },
    { emoji: "💌", text: "Tín hiệu vũ trụ: Luôn được yêu thương, chiều chuộng và gặp toàn những điều tử tế!" }
  ],

  // 3 bài viết / thẻ kỷ niệm (có thể thêm thuộc tính image: "images/photo1.jpg" nếu muốn chèn ảnh thật)
  memories: [
    {
      tag: "CHUYÊN MỤC • TUỔI MỚI",
      title: "Rực Rỡ & Tự Tin Tỏa Sáng",
      description: "Luôn vững vàng là chính mình và tận hưởng trọn vẹn từng khoảnh khắc đáng nhớ.",
      accent: "#9b2226",
      image: "img/image1.png"
    },
    {
      tag: "CHUYÊN MỤC • HÀNH TRÌNH",
      title: "Bước Tiến Vững Chắc",
      description: "Mỗi thử thách đi qua đều trở thành cột mốc đáng tự hào cho hành trình mới.",
      accent: "#b47b2b",
      image: "img/image2.png"
    },
    {
      tag: "CHUYÊN MỤC • ĐỜI SỐNG",
      title: "Bình An Trong Từng Ngày",
      description: "Bao quanh bởi tiếng cười, những tách cà phê ngon và những người bạn chân thành.",
      accent: "#2b5876",
      image: "img/image3.png"
    }
  ]
};
