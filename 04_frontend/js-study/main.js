// ====================자바 스크립트 들어가기 전 실습====================
// console.log("Hello World");
// console.log(1 + 20);
// console.log([1, 2, 3]);    // [] : 리스트라는 이름 대신 ararry라고 읽고쓴다.
// console.table([
//     { 과목: 'HTML', 점수: 90 },
//     { 과목: 'python', 점수: 80 },
//     { 과목: 'DB', 점수: 96 }
// ]);
// ======================================================================

// var age = 30;           // 현재는 사용하지 않는 문법

const name = "김칸트"; // 상수 (나중에 바꿀 수 없는 값)
let score = 80; // 변수 (나중에 바꿀 수 있는 값)
score = score + 15;

console.log(score);

// name = "이승훈";

// ======================================================================

// 자료형
let age; // 변수지정할 때 자료형을 지정하지 않으면 undefined라고 뜸
console.log(typeof 20);
console.log(typeof "hello");
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof age);
console.log(typeof null); // null은 원시값 , 초기 버그
console.log(typeof 10n); //bigint
console.log(typeof [1, 2, 3]); // object
console.log(typeof { a: 1 }); // object
// node js를 설치 안했으면 출력을 확인할 때 번거롭게 확인해야한다.

console.clear(); // 위에 콘솔들을 출력에서 지우겠다.
let course = "수영기초";
const week = 3;
console.log("강좌:" + course);
console.log(`강좌: ${course}, ${week}주`);
course = "Tennis Basic";
console.log(
  course.length,
  course.toUpperCase(),
  course.toLowerCase(),
  course.includes("Basic"), // () 안에 있는 값이 course에 포함되어 있는지 확인하는 메서드
);

console.log("3" + 4);
console.log("3" * 4); // 문자열과 숫자를 곱해도 int 형식으로 계산됨 (Number()가 빠진버전)
console.log(Number("3") * 4); // 위 코드랑 같은 거다. Number()가 들어간 버전

// ======================================================================

// 연산자
console.log(1 == "1"); // "1" 숫자로 형을 변환한 후에 비교연산 : true
console.log(1 === "1"); // 자료형까지 비교 (이 연산자만 사용한다.)

// false는 내부적으로 0이라는 값과 같다.
console.log(0 == false); // true가 뜬다.

// 나머지 연산(Moduler) %
console.log(10 % 3);

// 거듭제곱
console.log(2 ** 10); // 2^10 = 1024

// zero div
console.log(10 / 0); // infinity(무한대)

// ======================================================================

console.clear();
// 조건문
const score2 = 87;

let grade;

if (score2 >= 90) {
  grade = "A";
} else if (score2 >= 80) {
  grade = "B";
} else {
  grade = "C";
}
console.log(`${score2}점은 ${grade}등급`); // ()점은 ()등급

// ======================================================================

// switch
console.clear();
const day = "월";

switch (day) {
  //   case "월":
  //     console.log("주말이 아닙니다.");
  //     break;
  //   case "화":
  //     console.log("주말이 아닙니다.");
  //     break;
  case "토":
  case "일":
    console.log("주말");
    break;
  default:
    console.log("평일");
}

// ======================================================================

// 삼항 연산자
console.clear();

const age2 = 18;

const label = age2 >= 20 ? "성인" : "미성년자";

console.log(label);

// 논리 연산자
const isMember = true,
  hasCoupon = false;

console.log(isMember && hasCoupon); // AND false
console.log(isMember || hasCoupon); // OR true
console.log(!isMember); // NOT true

// ======================================================================

// 반복문
/*
for (초기시작값; 종료조건; 증감){
//     //반복 로직
}
*/
let a = 1;
// a++; // a = a + 1;
// ++a; // a = a + 1; 변수를 먼저 읽고 연산하느냐 차이
console.log(a++);
console.log(++a);

let b = 1;
console.log(++b); // 2
console.log(--b); // 1

i: (0, 1, 2, 3, 4);
// 5회 반복
for (let i = 0; i < 5; i++) {
  console.log(`${i + 1} 번째 반복`);
}
// while (조건) <= 조건이 true 인 동안 계속 반복
let amount = 1000;
let months = 0;

while (amount < 10000) {
  amount = amount * 1.1;
  //   months++;

  if (months === 12) break;
}

console.log(`${months}개월 뒤에 ${Math.round(amount)                                                                               
// 배열에서 값을 하나씩
const fruits = ["사과", "바나나", "귤"];
for (const fruit of fruits) {
  console.log(fruit);
}

const score3 = [72, 95, 88, 64, 91];
let sum = 0;
let max = score3[0];

for (const s of score3) {
  sum += s; // sum
  if (s > max) max = s;
}

// (평균(), 최고());
console.log(`퍙균 : ${sum / score3.length}`);
console.log(`최고 : ${max}`);

console.clear();
// break, continue
for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) continue; // 짝수는 건너뛴다.
  if (i === 7) break;

  console.log(i);
}

// ======================================================================
// 내가 작성한 코드
console.clear();
// 구구단 for 번 반복 1단 ~ 9단
let i = [];
let ii = [];

for (let i = 1; i < 10; i++) {
  for (let ii = 1; ii < 10; ii++) {
    console.log(`${i} X ${ii} = ${i * ii}`);
  }
}
// 튜터님이 작성한 코드
for (let dan = 1; dan < 10; dan++) {
  let line = "";
  for (let n = 1; n <= 9; n++) {
    line += `(${dan} X ${n} = ${dan * n})`;
  }
  console.log(line);
}
// ======================================================================
