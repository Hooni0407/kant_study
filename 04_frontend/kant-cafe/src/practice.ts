// 실습을 위해서 만든 파일이며, 나중에 문법설명을 위해서 놔둠
// 타입 표기
// 노란색 밑줄은 아직 해당 변수를 사용하자 않았다는 뜻
const name: string = "아메리카노";
const price: number = 3000;
const size: string = "tall";

let quantity: number = 2;
quantity = quantity + 1;

// 2. 배열
const prices: number[] = [3000, 4000];
console.log(prices);

// 3. 함수 매개변수의 타입, 반환 타입
function total(price: number, quantity: number): number {
  return price * quantity;
}

console.log(total(price, quantity));
