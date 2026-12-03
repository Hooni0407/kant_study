// 호이스팅(Hoisting)
// var: 호이스팅 undefined
console.log(a);
var a = "전역변수";

// 두번쨰. let / const : 호이스팅되고 초기화 안됨
// console.log(bb); // (참조오류) ReferenceError
// let bb = 20;

// 세번째. function :
getData();
function getData() {
  console.log("Data...");
}

// 네번째. Arrow Function : Hoisting 불가
const login = () => {
  console.log("로그인 성공");
};
login();
// 함수 Function

/*
  function 함수명 (파라미터명, ...)
  {
    return 반환값;
  }
*/

function getWeatherData() {
  const b = "오늘 날씨";
  if (true) {
    const c = "if문 내에서 선언된 변수";
    console.log(b);
    console.log(c);
  }
}

getWeatherData();

console.clear();
// 함수 파라미터
function add(a, b) {
  let sum = a + b;
  return sum; // return a + b;
}

let result = add(10, 20);
console.log(result);

console.log(add(5, 2));

// ==========================================================
// 함수 표현식
console.clear();
const sub = function (a, b) {
  return a - b;
};
console.log("뺄셈 연산 : 함수표현식", sub(10, 5));

// 화살표 함수 (Arrow Function)
console.clear();
const mul = (a, b) => a * b;
console.log("화살표 함수 :", mul(5, 5));

// 기본값 (Defualt Parameter)
console.clear();

function loginWidthId(userId = "방문자님이") {
  console.log(userId, "로그인 하였습니다.");
}

loginWidthId("zack님이");
loginWidthId();

function divide(a, b) {
  if (b === 0) return null;
  return a / b;
}

// 널 병합 연산자 ??
// () ?? () 왼쪽이 null이면 오른쪽을 반환하다.
// ?? 연산자 :  앞에 있는 변수혹은 함수가 null아니면 앞을 출력 그게 아니라면 뒤를 출력하다.
console.log(divide(10, 0) ?? "0으로 나눌 수 없습니다.");

// ============================================================================================
// 콜백함수 (Callback Function)
// 함수를 파라미터로 전달
console.clear();
function repeat(time, action) {
  for (let i = 0; i < time; i++) {
    action(i);
  }
}

// repeat(5, 함수)
repeat(5, (n) => console.log(`${n}번째 실행`));

function actionFunc(n) {
  console.log(`${n}번째 실행`);
}

// repeat(10, actionFunc);
// actionFunc(10);

// ============================================================================================
// 배열
console.clear();

const fruits = ["사괴", "바나나"];
console.log(fruits);

fruits.push("포도") // Array 마지막에 추가 (파이썬에서 append()와 같은 메서드)
console.log(fruits);
fruits.unshift("딸기"); // Array 맨 앞에 추가
console.log(fruits);
console.log(fruits.length, fruits[2], fruits.at(-1));
// indexOf("검색할 값") 없는 경우 -1이 리턴하다.
console.log(fruits.indexOf("사과"));
console.log(fruits.indexOf("망고"));
console.log(fruits.includes("포도"));

// slice(from, to) : 특정 영역을 짤라서 새로운 배열로 반환
const copyArray = fruits.slice(1, 3);
console.log(copyArray);

// ============================================================================================
// 객체
console.clear();

const user = {
  name: "이승훈",
  age: 30,
  skills: ["HTML", "JavaScript", "DB"]
};


// 객체(object) -> JSON 문자열 변경 : stringity (직렬화 Serialize)
const jsonStr = JSON.stringify(user);
console.log(typeof jsonStr, jsonStr);

// JSON 문자열을 => 객체(object) : parse (역직렬화 Deserialize)
const backObj = JSON.parse(jsonStr);
console.log(backObj.name, backObj.age, backObj.skills[1]);

console.log(user.name, user.age, user.skills[0]);

// 없는 키 추가
user.email = "lsh@aaa.com"; // 추가
user.age = 26;              // 수정
console.log(user);

delete user.email;          // 삭제
console.log(user);

const products = [
  { name: "키보드", price: 3000, stock: 3 },
  { name: "마우스", price: 5000, stock: 0 },
  { name: "모니터", price: 12000, stock: 12 },
]

let total = 0;
const soldOut = [];

for (const p of products) {
  total += p.price * p.stock;
  if (p.stock === 0) soldOut.push(p.name);
}

console.log(`재고 금액 합계 : ${total.toLocaleString()}원`);
// toLocaleString() : 숫자나 날짜를 지역(나라)의 표기 방식에 맞는 문자열로 바꿔주는 메서드
console.log(`품절 상품 : ${soldOut}`);