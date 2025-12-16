let s = window.prompt("Nhap so giay vao :");
let hour = (s - (s % 3600)) / 3600;
let minute = ((s % 3600) - ((s % 3600) % 60)) / 60;
let second = s - minute * 60 - hour * 3600;
let ketQua = `
 ${hour}h${minute}m${second}s
`;
console.log(ketQua);
