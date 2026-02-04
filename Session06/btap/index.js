let loginCount = 0;
let isLogin = false;

while (loginCount < 3) {
    let user = prompt("Nhập tài khoản:");
    let pass = prompt("Nhập mật khẩu:");

    if (user === "admin" && pass === "12345") {
        alert("Đăng nhập thành công!");
        isLogin = true;
        break;
    } else {
        loginCount++;
        let remain = 3 - loginCount;

        if (user !== "admin" && pass !== "12345") {
            alert("Sai tài khoản và mật khẩu! Còn " + remain + " lần");
        } else if (user !== "admin") {
            alert("Sai tài khoản! Còn " + remain + " lần");
        } else {
            alert("Sai mật khẩu! Còn " + remain + " lần");
        }
    }
}

if (isLogin === false) {
    alert("Tài khoản đã bị khóa");
}

let libraries = ["Toán", "Văn", "Anh"];
let choice;

do {
    choice = +prompt(`
========= MENU =========
1. Nhập thêm lô sách mới
2. Hiển thị danh sách sách
3. Tìm kiếm sách
4. Cập nhật tên sách
5. Đảo ngược thứ tự kệ sách
6. Nhập kho từ nguồn khác
7. Thoát chương trình
========================
Nhập lựa chọn (1-7):
`);

    switch (choice) {

        case 1:
            let input = prompt("Nhập tên các sách (cách nhau bằng dấu phẩy):");
            let temp = input.split(",");
            let countAdd = 0;

            for (let i = 0; i < temp.length; i++) {
                let name = temp[i].trim();
                if (name !== "") {
                    libraries[libraries.length] = name;
                    countAdd++;
                }
            }

            console.log("Đã thêm " + countAdd + " sách vào kho");
            alert("Đã thêm thành công " + countAdd + " cuốn sách mới");
            break;

        case 2:
            console.log("=== DANH SÁCH SÁCH ===");
            for (let i = 0; i < libraries.length; i++) {
                console.log((i + 1) + ". " + libraries[i]);
            }
            alert("Đã hiển thị danh sách sách");
            break;

        case 3:

            let findName = prompt("Nhập tên sách cần tìm:");
            let found = 0;
            let pos = -1;

            for (let i = 0; i < libraries.length; i++) {
                if (libraries[i].toLowerCase() === findName.toLowerCase()) {
                    found = 1;
                    pos = i;
                    break;
                }
            }

            if (found === 1) {
                console.log("Sách " + libraries[pos] + " được tìm thấy tại vị trí " + pos);
                alert("Đã tìm thấy sách \"" + findName + "\" tại vị trí " + pos);
            } else {
                console.log("Không tìm thấy");
                alert("Không tìm thấy sách cần tìm");
            }
            break;


        case 4:
            let oldName = prompt("Nhập tên sách cần sửa:");
            let newName = prompt("Nhập tên sách mới:");
            let flagUpdate = 0;

            for (let i = 0; i < libraries.length; i++) {
                if (libraries[i] === oldName) {
                    libraries[i] = newName;
                    flagUpdate = 1;
                    break;
                }
            }

            if (flagUpdate === 1) {
                console.log("Cập nhật tên sách thành công");
                alert("Cập nhật tên sách thành công");
            } else {
                console.log("Sách không tồn tại");
                alert("Sách cần cập nhật không tồn tại");
            }
            break;

        case 5:
            let left = 0;
            let right = libraries.length - 1;

            while (left < right) {
                let temp = libraries[left];
                libraries[left] = libraries[right];
                libraries[right] = temp;
                left++;
                right--;
            }

            console.log("=== DANH SÁCH SAU KHI ĐẢO ===");
            for (let i = 0; i < libraries.length; i++) {
                console.log((i + 1) + ". " + libraries[i]);
            }
            alert("Đã đảo ngược thứ tự kệ sách");
            break;

        case 6:
            let other = ["Sách Kỹ Năng", "Truyện Tranh"];

            for (let i = 0; i < other.length; i++) {
                libraries[libraries.length] = other[i];
            }

            console.log("Đã gộp kho sách thành công");
            alert("Đã gộp kho sách từ nguồn khác thành công");
            break;

        case 7:
            console.log("Hẹn gặp lại!");
            alert("Hẹn gặp lại!");
            break;

        default:
            alert("Lựa chọn không hợp lệ!");
    }

} while (choice !== 7);
