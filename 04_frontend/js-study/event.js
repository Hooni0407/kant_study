// DOM Element 추출
const like = document.querySelector("#like");
const count = document.querySelector("#count");

// 좋아요 누적 변수
let likes = 0;

// 버튼 클릭 이벤트 선언
like.addEventListener("click", (event) => {
  // 누군가 와서 클릭할 때까지 대기하고 클릭 시 추가하는 것
  likes += 1; // likes++;
  // 출력
  count.textContent = likes;
  console.log(event.type, event.target.id);
});

// 텍스트 변경 이벤트 선언
const memo = document.querySelector("#memo");
const len = document.querySelector("#len");

memo.addEventListener("input", (e) => {
  len.textContent = `${e.target.value.length}/50`;
});
// 보통 e는 예외처리, 에러 잡을 때 e로 표현해서 다른 개발자들이 보기엔 좋지 않으므로 변수명을 제대로 작성해야한다

// 새로고침 막기
const signup = document.querySelector("#signup");
const msg = document.querySelector("#msg");

signup.addEventListener("submit", (event) => {
  event.preventDefault(); // 새로고침 막기
  // Object.fromEntries [키, 값] 객체를 생성
  const data = Object.fromEntries(new FormData(signup)); // new: 새로운 객체를 생성함
  // FormData(): 데이터를 수집함
  msg.textContent = `${data.nickname}님 환영합니다!`;

  // 폼 태그 초기화
  signup.reset();
});
