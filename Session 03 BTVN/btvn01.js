let totalBorrowsToday = +prompt("Hôm nay có bao nhiêu lượt mượn sách ?");

let borrowCount = 0;

for (let borrowIndex = 1; borrowIndex <= totalBorrowsToday; borrowIndex++) {
  console.log(`--- Lượt mượn thứ ${borrowIndex} ---`);

  let borrowerName = prompt("Nhập tên người mượn:");
  let borrowedBookName = prompt("Nhập tên sách:");
  let borrowDurationDays = +prompt("Nhập số ngày mượn (1 - 30):");

  if (borrowDurationDays > 14) {
    console.log("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
  } else {
    console.log("Mượn thành công");
  }

  borrowCount++;
}

console.log(`Tổng số lượt mượn trong ngày: ${borrowCount}`);
