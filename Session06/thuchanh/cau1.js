var arrStudent = "Quý, Nam, Lan, Hùng, Nam";

var students = arrStudent.split(", ");

console.log("Mảng học viên ban đầu:");
console.log(students);

students.reverse();

console.log("Mảng học viên sau khi đảo ngược:");
console.log(students);

let flag = 0;

for (let i = 0; i < students.length; i++) {
    if (students[i] == "Lan") {
        flag = 1;
    }
}

if (flag == 1) {
    console.log("Tên Lan tồn tại trong mảng");
} else {
    console.log("Tên Lan không tồn tại trong mảng");
}

let index = -1;

for (let i = 0; i < students.length; i++) {
    if (students[i] == "Nam") {
        index = i;
        break;
    }
}

console.log("Vị trí đầu tiên của tên Nam trong mảng là: " + index);
