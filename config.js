/**
 * Tùy chỉnh toàn bộ nội dung trang chúc mừng sinh nhật tại đây.
 * Sau khi chỉnh sửa, commit & push lên GitHub để cập nhật trang GitHub Pages.
 */
window.HPBD_CONFIG = {
  recipientName: "DH",
  topBadge: "HPBD • DH",
  dateLabel: "19/12/2026 • Chúc mừng sinh nhật",
  // Thời điểm mở khóa thiệp (theo giờ Việt Nam +07:00)
  unlockDate: "2026-12-19T00:00:00+07:00",
  unlockDateDisplay: "19/12/2026",
  introSubtitle: "Có một món quà nhỏ đầy bất ngờ đang chờ DH mở ra vào ngày đặc biệt ✨",
  heroLead:
    "Chúc DH bước sang tuổi mới thật nhiều sức khỏe, bình an, luôn mỉm cười và chạm tới mọi điều mình mơ ước.",

  // Số lượng nến trên bánh kem (khuyên dùng 3 - 7 cây cho cân đối)
  candleCount: 5,

  // Nội dung bức thư (mỗi phần tử là một đoạn văn)
  letterParagraphs: [
    "Chúc mừng sinh nhật DH! 🎉",
    "Thêm một tuổi mới, chúc bạn luôn giữ được sự nhiệt huyết, tinh thần tích cực và những niềm vui giản dị mỗi ngày.",
    "Mong mọi dự định sắp tới của DH đều thuận lợi, công việc suôn sẻ, xung quanh luôn có gia đình và những người bạn thật lòng yêu quý.",
    "Hôm nay hãy tự thưởng cho mình thật nhiều niềm vui và một điều ước thật đẹp khi thổi nến nhé!"
  ],
  signature: "Thân mến,\nFrom Triệu ✨",

  // Các lời chúc ngẫu nhiên khi bấm nút "Rút lời chúc mới" hoặc làm nổ bóng bay
  randomWishes: [
    { emoji: "🌈", text: "Tuổi mới rực rỡ sắc màu, ngày nào cũng có lý do để mỉm cười!" },
    { emoji: "🚀", text: "Mọi kế hoạch và mục tiêu của DH đều cất cánh thuận lợi!" },
    { emoji: "🍀", text: "May mắn gõ cửa, bình an ở lại, buồn phiền bay xa!" },
    { emoji: "💎", text: "Sức khỏe dồi dào, tinh thần luôn tràn đầy năng lượng tích cực!" },
    { emoji: "🎁", text: "Gặp đúng người, đúng thời điểm và nhận thật nhiều điều bất ngờ tốt đẹp!" },
    { emoji: "☕", text: "Những ngày bận rộn vẫn luôn có những khoảng lặng thật chill và ấm áp!" }
  ],

  // 3 thẻ kỷ niệm / lời nhắn (có thể thêm thuộc tính image: "images/photo1.jpg" nếu muốn chèn ảnh thật)
  memories: [
    {
      tag: "Tuổi mới",
      title: "Rực rỡ & Tỏa sáng",
      description: "Luôn tự tin là chính mình và tận hưởng từng khoảnh khắc đáng nhớ.",
      accent: "#ff6b9d",
      emoji: "✨"
    },
    {
      tag: "Hành trình",
      title: "Vững vàng tiến bước",
      description: "Mỗi thử thách đều trở thành bước đệm cho những thành công mới.",
      accent: "#ffd166",
      emoji: "🌟"
    },
    {
      tag: "Hạnh phúc",
      title: "Bình an mỗi ngày",
      description: "Bao quanh bởi tiếng cười, sự ấm áp và những người thương yêu.",
      accent: "#64dfdf",
      emoji: "🎈"
    }
  ]
};
