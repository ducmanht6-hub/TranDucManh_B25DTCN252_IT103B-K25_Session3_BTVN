let successfulExtensions = 0;
let failedExtensions = 0;

while (true) {
  let extensionRequest = prompt("Có yêu cầu gia hạn mới không? (có/không)");

  if (!extensionRequest) continue;

  extensionRequest = extensionRequest.toLowerCase();

  if (extensionRequest === "không") {
    break;
  }

  if (extensionRequest !== "có") {
    console.log("Lựa chọn không hợp lệ, vui lòng nhập lại!");
    continue;
  }

  let readerName = prompt("Nhập tên bạn đọc:");
  let bookTitle = prompt("Nhập tên sách:");
  let borrowedDurationDays = +prompt("Nhập số ngày đã mượn (>= 1):");
  let extensionDays = +prompt("Nhập số ngày muốn gia hạn thêm (>= 1):");

  let totalBorrowedDays = borrowedDurationDays + extensionDays;

  if (totalBorrowedDays > 60) {
    console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
    failedExtensions++;
  } else if (borrowedDurationDays > 45) {
    console.log("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
    failedExtensions++;
  } else {
    console.log("Gia hạn thành công");
    successfulExtensions++;
  }
}

console.log(`--- THỐNG KÊ CA LÀM VIỆC ---`);
console.log(`Số lần gia hạn thành công: ${successfulExtensions}`);
console.log(`Số lần gia hạn không thành công: ${failedExtensions}`);
