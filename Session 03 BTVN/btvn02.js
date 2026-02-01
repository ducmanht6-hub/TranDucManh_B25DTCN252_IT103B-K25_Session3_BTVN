let totalReturnsToday = +prompt("Hôm nay có bao nhiêu lượt trả sách?");

let lateReturnCount = 0;

for (let returnIndex = 1; returnIndex <= totalReturnsToday; returnIndex++) {
  console.log(`--- Lượt trả thứ ${returnIndex} ---`);

  let returnerName = prompt("Nhập tên người trả:");
  let returnedBookName = prompt("Nhập tên sách:");

  let borrowedDurationDays;

  while (true) {
    borrowedDurationDays = +prompt("Nhập số ngày đã mượn (>= 1):");
    if (borrowedDurationDays >= 1 && Number.isInteger(borrowedDurationDays)) {
      break;
    }
    console.log("Số ngày không hợp lệ, vui lòng nhập lại!");
  }

  if (borrowedDurationDays <= 14) {
    console.log("Trả đúng hạn");
  } else if (borrowedDurationDays <= 21) {
    console.log("Trả muộn nhẹ - Phạt nhắc nhở");
    lateReturnCount++;
  } else {
    console.log("Quá hạn nghiêm trọng - Cần ghi biên bản phạt");
    lateReturnCount++;
  }
}

console.log(`--- THỐNG KÊ CUỐI NGÀY ---`);
console.log(`Tổng số lượt trả sách: ${totalReturnsToday}`);
console.log(`Số lượt trả muộn (≥ 15 ngày): ${lateReturnCount}`);
