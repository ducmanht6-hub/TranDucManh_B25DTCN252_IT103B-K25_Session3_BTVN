let totalReservationRequests = 0;
let approvedReservations = 0;
let rejectedReservations = 0;
let pendingReservations = 0;

while (true) {
  let hasNewReservation = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)");

  if (hasNewReservation === "không") break;
  if (hasNewReservation !== "có") continue;

  totalReservationRequests++;

  let readerName = prompt("Tên bạn đọc:");
  let bookCode = prompt("Mã sách:");
  let bookTitle = prompt("Tên sách:");
  let expectedWaitDays = parseInt(prompt("Số ngày dự kiến chờ (>=1):"));
  let priorityLevel = parseInt(prompt("Ưu tiên (1-3):"));

  if (expectedWaitDays > 45) {
    rejectedReservations++;
    console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
  } else if (priorityLevel === 3) {
    approvedReservations++;
    console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
  } else if (priorityLevel === 2 && expectedWaitDays <= 30) {
    approvedReservations++;
    console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
  } else if (priorityLevel === 1 && expectedWaitDays <= 21) {
    approvedReservations++;
    console.log("Đặt trước thành công");
  } else {
    pendingReservations++;
    console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
  }
}

console.log("--- BÁO CÁO CUỐI CA ---");
console.log("Tổng số yêu cầu:", totalReservationRequests);
console.log("Đặt trước thành công:", approvedReservations);
console.log("Bị từ chối:", rejectedReservations);
console.log("Chờ xét duyệt:", pendingReservations);
