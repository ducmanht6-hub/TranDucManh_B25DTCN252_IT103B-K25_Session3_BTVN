let totalCheckedBooks = 0;
let lostBookCount = 0;
let outOfStockCount = 0;
let highStockCount = 0;
let normalStockCount = 0;

while (true) {
  let continueChecking = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)");

  if (!continueChecking) continue;
  continueChecking = continueChecking.toLowerCase();

  if (continueChecking === "không") {
    break;
  }

  if (continueChecking !== "có") {
    console.log("Lựa chọn không hợp lệ, vui lòng nhập lại!");
    continue;
  }

  let bookCode;
  while (true) {
    bookCode = prompt("Nhập mã sách (không được để trống):");
    if (bookCode) break;
    console.log("Mã sách không hợp lệ, nhập lại!");
  }

  let bookTitle = prompt("Nhập tên sách:");
  let actualQuantity = +prompt("Nhập số lượng thực tế trong kho (>= 0):");
  let bookStatus = +prompt("Nhập tình trạng sách:\n1 - Bình thường\n2 - Mất");

  totalCheckedBooks++;

  if (bookStatus === 2) {
    console.log("Kết quả: Sách mất");
    lostBookCount++;
  } else if (bookStatus === 1 && actualQuantity === 0) {
    console.log("Kết quả: Sách hết hàng");
    outOfStockCount++;
  } else if (bookStatus === 1 && actualQuantity >= 10) {
    console.log("Kết quả: Sách tồn kho nhiều");
    highStockCount++;
  } else if (bookStatus === 1 && actualQuantity >= 1 && actualQuantity <= 9) {
    console.log("Kết quả: Sách tồn kho bình thường");
    normalStockCount++;
  } else {
    console.log("Thông tin sách không hợp lệ");
  }
}

console.log(`--- BÁO CÁO KIỂM KÊ ---`);
console.log(`Tổng số sách đã kiểm kê: ${totalCheckedBooks} cuốn`);
console.log(`Số sách mất: ${lostBookCount} cuốn`);
console.log(`Số sách hết hàng: ${outOfStockCount} cuốn`);
