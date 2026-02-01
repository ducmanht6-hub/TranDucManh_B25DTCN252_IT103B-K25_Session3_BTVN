let password = "";
let attempts = 0;
let maxAttempts = 3;
let loggedIn = false;

while (attempts < maxAttempts) {
  password = prompt("Nhập mật khẩu:");

  if (password === "admin123") {
    console.log("Đăng nhập thành công");
    loggedIn = true;
    break;
  } else {
    attempts++;
    console.log("Sai mật khẩu! Lần còn lại:", maxAttempts - attempts);
  }
}

if (!loggedIn) {
  console.log("Hệ thống bị khóa");
} else {
  while (true) {
    let choice = prompt(
      "Chọn chức năng\n" +
        "1. Nhập lô sách mới\n" +
        "2. Vẽ sơ đồ kệ sách\n" +
        "3. Thoát\n" +
        "Nhập lựa chọn (1-3):",
    );

    if (choice === "1") {
      let n = Number(prompt("Bạn muốn nhập bao nhiêu cuốn sách?"));
      let totalPrice = 0;

      for (let i = 1; i <= n; i++) {
        let price = Number(prompt("Nhập giá tiền cuốn sách thứ " + i));

        if (price <= 0) {
          console.log("Giá không hợp lệ, bỏ qua cuốn này");
          continue;
        }

        totalPrice += price;
      }

      console.log("Tổng giá trị nhập kho đợt này là:", totalPrice);
    } else if (choice === "2") {
      for (let area = 1; area <= 3; area++) {
        for (let shelf = 1; shelf <= 5; shelf++) {
          if (area === 2 && shelf === 3) {
            console.log("Khu vực 2 - Kệ 3 (Đang sửa chữa)");
            continue;
          }

          console.log("Khu vực " + area + " - Kệ " + shelf);
        }
      }
    } else if (choice === "3") {
      console.log("Hẹn gặp lại!");
      break;
    } else {
      console.log("Lựa chọn không hợp lệ!");
    }
  }
}
while (true) {
  let choice = prompt(
    "Chọn chức năng\n" +
      "1. Nhập lô sách mới\n" +
      "2. Vẽ sơ đồ kệ sách\n" +
      "3. Thoát\n" +
      "Nhập lựa chọn (1-3):",
  );

  if (choice === "1") {
    let n = Number(prompt("Bạn muốn nhập bao nhiêu cuốn sách?"));
    let totalPrice = 0;

    for (let i = 1; i <= n; i++) {
      let price = Number(prompt("Nhập giá tiền cuốn sách thứ " + i));

      if (price <= 0) {
        console.log("Giá không hợp lệ, bỏ qua cuốn này");
        continue;
      }

      totalPrice += price;
    }

    console.log("Tổng giá trị nhập kho đợt này là:", totalPrice);
  } else if (choice === "2") {
    for (let area = 1; area <= 3; area++) {
      for (let shelf = 1; shelf <= 5; shelf++) {
        if (area === 2 && shelf === 3) {
          console.log("Khu vực 2 - Kệ 3 (Đang sửa chữa)");
          continue;
        }

        console.log("Khu vực " + area + " - Kệ " + shelf);
      }
    }
  } else if (choice === "3") {
    console.log("Hẹn gặp lại!");
    break;
  } else {
    console.log("Lựa chọn không hợp lệ!");
  }
}
