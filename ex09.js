let year = +prompt("Nhap so nam can kiem tra nhua hay ko :");
let result =
  year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0) ? "True" : "False";
console.log(result);
