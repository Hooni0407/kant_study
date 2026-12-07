// ※ 앞으로 프로젝트에서 계속 사용해야해서 따로 만든 파일이다.

// 타입 Type
// 상품 구분(종류) | 유니온
export type Category = "coffee" | "tea" | "icecream";

// 메뉴
export type Menu = {
  id: number;
  name: string;
  price: number;
  category: Category;
}; // 상품들은 전부 고유값을 갖고 있어야 한다. | 타입은 전부 대문자로 시작하는게 관례

// 장바구니
export type CartItem = {
  menu: Menu;
  quantity: number;
};
