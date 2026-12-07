// DOM (Document Object Mode)
const title = document.querySelector("#title");
// querySelector :조건에 맞는 첫 번째 요소 하나만 반환 (없으면 null)
// id를 가져올 때는 앞에 #을 붙인다
const items = document.querySelectorAll(".item");
// class를 가져올 땐 앞에 .을 붙이다

console.log(title.textContent);
console.log(items.length);

items.forEach((i) => console.log(i.textContent));

title.textContent = "제목 변경";
items[0].classList.add("active"); // 실시간으로 class를 추가할 수 있다
items[1].classList.toggle("active"); // 해당 클래스가 없으면 추가하고 있으면 제거해준다

console.log(items[1].classList.contains("active")); // 이런 클래스가 있나요? 라는 코드

// const box = document.querySelector("#box");
// // box.textContent = "<b>bold</b>"; // 잘못된 예시
// box.innerHTML = "<b><u>굵게</u></b>"; // 글자를 굵게, 밑줄 표시

// // DOM Element 추가
// const menu = document.querySelector(".menu");
// const li = document.createElement("li"); // createElement() : 괄호 안에는 html 태그를 작성해주면 된다
// li.className = "item"; // html에서 <li class="item"></li> 에서 class="item"를 입력한거다.
// li.textContent = "블로그"; // <li class="item">블로그</li> 코드중에 블로그를 추가한 격이다
// menu.append(li); // 맨 뒤에 블로그 추가
// items[2].remove(); // 연락처 삭제
