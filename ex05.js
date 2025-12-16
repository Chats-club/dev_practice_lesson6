let point1_x = window.prompt("Nhap toaa do x1 :");
let point1_y = window.prompt("Nhap toaa do y1 :");
let point2_x = window.prompt("Nhap toaa do x2 :");
let point2_y = window.prompt("Nhap toaa do y2 :");
let distance = Math.sqrt(
  (point2_x - point1_x) ** 2 + (point2_y - point1_y) ** 2
);
console.log(distance);
