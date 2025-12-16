let hour1 = prompt("Nhap vao so gio h1:");
let minute1 = prompt("Nhap vao so phut m1:");
let hour2 = prompt("Nhap vao so gio h2:");
let minute2 = prompt("Nhap vao so phut m2:");
let result =
  hour1 > hour2
    ? "True"
    : hour1 === hour2 && minute1 > minute2
    ? "True"
    : "False";
console.log(result);
