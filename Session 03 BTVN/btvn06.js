let totalFeedbacks = 0;
let severeComplaintCount = 0;
let mediumComplaintCount = 0;
let lightComplaintCount = 0;
let suggestionFeedbackCount = 0;
let positiveFeedbackCount = 0;

while (true) {
  let hasNewFeedback = prompt(
    "Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)",
  );

  if (hasNewFeedback === "không") {
    break;
  }

  if (hasNewFeedback !== "có") {
    console.log("Vui lòng nhập 'có' hoặc 'không'");
    continue;
  }

  let readerName = prompt("Tên bạn đọc:");
  if (!readerName) {
    console.log("Tên bạn đọc không được để trống!");
    continue;
  }

  let readerCardCode = prompt("Mã thẻ bạn đọc (có thể để trống):");

  let feedbackType = Number(
    prompt(
      "Loại phản hồi:\n1 - Khiếu nại\n2 - Đề xuất cải thiện\n3 - Phản hồi tích cực",
    ),
  );

  let complaintSeverityLevel = 0;
  if (feedbackType === 1) {
    complaintSeverityLevel = Number(
      prompt("Mức độ nghiêm trọng:\n1 - Nhẹ\n2 - Trung bình\n3 - Nghiêm trọng"),
    );
  }

  let feedbackContent = prompt("Nội dung ngắn gọn:");

  totalFeedbacks++;

  if (feedbackType === 1 && complaintSeverityLevel === 3) {
    severeComplaintCount++;
    console.log("→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
  } else if (feedbackType === 1 && complaintSeverityLevel === 2) {
    mediumComplaintCount++;
    console.log("→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
  } else if (feedbackType === 1 && complaintSeverityLevel === 1) {
    lightComplaintCount++;
    console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ");
  } else if (feedbackType === 2) {
    suggestionFeedbackCount++;
    console.log("→ Cảm ơn! Đề xuất đã được ghi nhận");
  } else if (feedbackType === 3) {
    positiveFeedbackCount++;
    console.log("→ Cảm ơn bạn đã phản hồi tích cực!");
  } else {
    console.log("→ Thông tin không hợp lệ");
  }
}

console.log("--- BÁO CÁO CUỐI CA ---");
console.log("Tổng số phản hồi/khiếu nại đã xử lý:", totalFeedbacks);
console.log("Khiếu nại nghiêm trọng (mức 3):", severeComplaintCount);
console.log("Khiếu nại trung bình (mức 2):", mediumComplaintCount);
console.log("Khiếu nại nhẹ (mức 1):", lightComplaintCount);
console.log("Đề xuất cải thiện:", suggestionFeedbackCount);
console.log("Phản hồi tích cực:", positiveFeedbackCount);

