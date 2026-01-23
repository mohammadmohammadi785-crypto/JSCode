let n1 = 0;
if (n1 > 0) console.log("عدد مثبت است");
else if (n1 < 0) console.log("عدد منفی است");
else console.log("عدد مساوی به صفر است");

let n2 = 41;
console.log(n2 % 2 === 0 ? "زوج" : "فرد");

let age = 17;
console.log(age >= 18 ? "می‌تواند رأی دهد" : "نمی‌تواند رأی دهد");

let ch = "f".toLowerCase();
console.log("aeiou".includes(ch) ? "حرف صدادار است" : "حرف بی‌صداست");

let hour = 21;
if (hour <= 12) console.log("Good morning");
else if (hour <= 17) console.log("Good afternoon");
else if (hour <= 20) console.log("Good evning");
else console.log("Good night");

let a = 8,
  b = 12,
  c = 5;
let max = a;
if (b > max) max = b;
if (c > max) max = c;
console.log(max);

let score = 84;
if (score >= 90) console.log("A");
else if (score >= 80) console.log("B");
else if (score >= 70) console.log("C");
else if (score >= 60) console.log("D");
else console.log("F");

let color = "زرد";
if (color === "سبز") console.log("برو");
else if (color === "زرد") console.log("آهسته");
else if (color === "قرمز") console.log("ایست");
else console.log("رنگ نامعتبر");

let temp = 9;
if (temp >= 35) console.log("هوا خیلی گرم است");
else if (temp >= 20) console.log("هوا خوب است");
else if (temp >= 10) console.log("هوا سرد است");
else console.log("هوا خیلی سرد است");

let n10 = 100;
console.log(n10 >= 1 && n10 <= 100 ? "در محدوده است" : "در محدوده نیست");

let A = 20,
  B = 5;
if (B === 0) console.log("تقسیم بر صفر مجاز نیست");
else console.log(A % B === 0 ? "بخش‌پذیر است" : "بخش‌پذیر نیست");

let x = 15,
  y = 0,
  op = "/";
if (op === "+") console.log(x + y);
else if (op === "-") console.log(x - y);
else if (op === "*") console.log(x * y);
else if (op === "/") {
  if (y === 0) console.log("تقسیم بر صفر مجاز نیست");
  else console.log(x / y);
} else console.log("عملگر نامعتبر");

let player = "Rock";
let computer = "Seasors";
if (player === computer) console.log("Equal");
else if (
  (player === "Rock" && computer === "Seasors") ||
  (player === "Paper" && computer === "Rock") ||
  (player === "Seasors" && computer === "Paper")
)
  console.log("User won");
else console.log("Computer won!");
