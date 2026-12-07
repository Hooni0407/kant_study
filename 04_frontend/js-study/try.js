// 예외 처리
// try / catch / finally

// 정석적인 문법==========================================
// function parseUser(text) {
//     try {

//     } catch (error) {

//     }
//   return JSON.parse(text); // 텍스트를 JSON 객체를 반환
// }
// =======================================================

function parseUser(text) {
  try {
    return JSON.parse(text); // 텍스트를 JSON 객체를 반환
  } catch (error) {
    console.log("읽기 실패", error.name);
    return null;
  } finally {
    console.log("JSON 파싱 작업 종료");
  }
}

console.log(parseUser('{"name": "김칸트"}'));
console.log(parseUser('{ name : "홍길동"}'));

// Error Raise : 에러 발생
console.clear();

// 출금 (잔액, 출금요청금액)
function withdraw(balance, amount) {
  // 잔액보다 출금요청금액이 큰 경우
  if (amount > balance) throw new Error(`잔액이 부족합니다. (${balance})원`);
}

try {
  withdraw(10000, 20000);
} catch (error) {
  console.log("실패:", error.message);
}

console.clear();
// 스프레드
const nums = [1, 2, 3];

const total = [...nums, 4, 5]; // [1, 2, 3, 4, 5] → 배열안에 다른 배열를 펼춰놓는다

console.log(total);

console.clear();
// 객체 스프레드
const settings = { theme: "dark", fontSize: 16 };

const globalSettings = { ...settings, fontFamily: "namu gothic" };
console.log(globalSettings);

console.clear();
// ? / ??
const user = { name: "김칸트", age: 23, level: 10 };
console.log(user.profile?.image); // 에러 대신에 undefined(앞에 연산자가 Null이 아닐때만 출력하겠다)
// console.log(user.getLevel());
console.log(user.getLevel?.()); // 없는 메서드도 안전하게

// ?? Null 병합연산자
// A ?? B; // A가 Null이면 B, A가 Null이 아니면 A
console.log(user.level ?? 50); // 10
console.log(user.nickname ?? "익명사용자"); // 10
