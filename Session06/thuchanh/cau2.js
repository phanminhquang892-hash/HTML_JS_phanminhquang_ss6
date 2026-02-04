let arrNumber = ["100","200","300","400"];

console.log("Các phần tử trong mảng là:");
for(let i = 1; i<= arrNumber.length;i++ ){
    console.log(arrNumber[i-1]);
}

console.log("Vị trí index của từng phần tử là:");
for (let i = 1; i <= arrNumber.length; i++) {
    console.log(i - 1);
}