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

// 4) map : 배열에서 요소(Element)을 하나씩 꺼내서 새로운 배열을 생성 (굉장히 많이 사용됨)
const nums: number[] = [1, 2, 3];
const double: number[] = nums.map((n) => n * 2); // [2, 4, 6]
console.log(nums, double);

// 객체 배열
const drinks = [
  { name: "아메리카노", price: 3000 },
  { name: "레몬티", price: 4000 },
];

// 이름만 추출 -> ["아메리카노", "레몬티"]
const names: string[] = drinks.map((drink) => drink.name);
console.log(names);

const labels: string[] = drinks.map(
  (drink) => `${drink.name} ${drink.price}원`,
);
console.log(labels);

// // spread syntax
// const item = { a: 1, b: 2 };
// {...item} // {a:1, b:2} 로 리턴된다.
// {...item, b:3} // {a:1, b:2, b:3} -> {a:1, b:3}

// {menu:"아아", quantity:1}
// {...item, quantity:2} // {menu:아아, quantity:1, quantity:2} -> {menu:아아, quantity:2}

// reduce 문법
const scores = [10, 20, 30];

const scoreSum = scores.reduce((sum, score) => sum + scoreSum, 0);
