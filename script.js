/* =========================================================
   1. 데이터 — 나중에 데이터베이스 표로 옮길 부분
   ========================================================= */

// 상품 분류
const CATEGORIES = ["강아지 먹이", "강아지 용품", "고양이 먹이", "고양이 용품"];

// 상품
const PRODUCTS = [
  { id: 1, name: "오리와 고구마 건사료 2kg", category: "강아지 먹이", price: 68000, stock: 30, image: "img/product-1.jpg",
    description: "오리고기와 고구마를 주재료로 구운 건사료입니다. 알갱이가 작아 소형견도 씹기 편합니다.",
    specs: { "용량": "2kg", "주재료": "오리고기, 고구마", "보관": "개봉 후 밀봉해 서늘한 곳" } },
  { id: 2, name: "소고기 큐브 동결건조 간식", category: "강아지 먹이", price: 24000, stock: 50, image: "img/product-2.jpg",
    description: "소고기를 네모나게 썰어 그대로 동결건조했습니다. 산책이나 훈련 때 한 조각씩 주기 좋습니다.",
    specs: { "용량": "150g", "주재료": "소고기", "보관": "뚜껑을 닫아 습기 없는 곳" } },
  { id: 3, name: "카라멜 가죽 목줄과 리드줄", category: "강아지 용품", price: 89000, stock: 15, image: "img/product-3.jpg",
    description: "소가죽에 박음질을 한 줄씩 더한 목줄과 리드줄 세트입니다. 이름을 새길 수 있는 메달이 함께 들어 있습니다.",
    specs: { "소재": "소가죽, 스테인리스", "목둘레": "30~42cm", "리드줄": "120cm" } },
  { id: 4, name: "메모리폼 소파 침대", category: "강아지 용품", price: 159000, stock: 8, image: "img/product-4.jpg",
    description: "등받이와 팔걸이가 있어 기대어 자는 강아지에게 맞는 침대입니다. 쿠션 커버는 벗겨서 빨 수 있습니다.",
    specs: { "크기": "90 × 65 × 35cm", "소재": "메모리폼, 면 혼방", "세탁": "커버 분리 세탁" } },
  { id: 5, name: "연어와 대구 건사료 1.5kg", category: "고양이 먹이", price: 72000, stock: 30, image: "img/product-5.jpg",
    description: "연어와 대구를 주재료로 만든 고양이 건사료입니다. 생선 향이 진해 입맛이 까다로운 고양이에게 권합니다.",
    specs: { "용량": "1.5kg", "주재료": "연어, 대구", "보관": "개봉 후 밀봉해 서늘한 곳" } },
  { id: 6, name: "참치 캔 4개 세트", category: "고양이 먹이", price: 26000, stock: 40, image: "img/product-6.jpg",
    description: "결대로 찢은 참치살을 국물과 함께 담은 습식 캔입니다. 한 번에 먹기 좋은 작은 크기입니다.",
    specs: { "용량": "80g × 4개", "주재료": "참치", "보관": "개봉 후 냉장, 하루 안에 급여" } },
  { id: 7, name: "원목 스크래처 캣타워", category: "고양이 용품", price: 189000, stock: 6, image: "img/product-7.jpg",
    description: "삼줄을 촘촘히 감은 기둥 위에 폭신한 자리를 올렸습니다. 긁고, 오르고, 그 위에서 쉴 수 있습니다.",
    specs: { "크기": "지름 50 × 높이 75cm", "소재": "원목, 삼줄", "무게": "9kg" } },
  { id: 8, name: "도자기 식기와 원목 받침 세트", category: "고양이 용품", price: 54000, stock: 20, image: "img/product-8.jpg",
    description: "고개를 덜 숙이고 먹도록 높이를 올린 식기입니다. 도자기 그릇 두 개는 받침에서 빼서 씻을 수 있습니다.",
    specs: { "크기": "36 × 18 × 15cm", "소재": "도자기, 원목", "세척": "그릇 식기세척기 사용 가능" } }
];

// 회원 등급: minSpent = 누적 결제 금액 기준(원), rate = 적립률(%)
const GRADES = [
  { id: 1, name: "우유", minSpent: 0,      rate: 1 },
  { id: 2, name: "버터", minSpent: 100000, rate: 3 },
  { id: 3, name: "젤리",   minSpent: 300000, rate: 5 },
  { id: 4, name: "체리",   minSpent: 700000, rate: 7 }
];

const SIGNUP_POINTS = 3000;   // 가입 축하 포인트
const SLIDE_TIME = 6000;      // 슬라이드가 바뀌는 간격 (6초)


/* =========================================================
   2. 저장소 — 지금은 브라우저(localStorage)에 저장합니다.
      데이터베이스를 연결할 때 이 부분을 바꾸면 됩니다.

      users  : { id, name, email, salt, passwordHash, createdAt }
      orders : { id, userId, items, total, usedPoints, paid, earnedPoints, ... }
      points : { id, userId, amount, reason, createdAt }  (+ 적립, - 사용)
      carts  : { 회원번호 또는 "guest": [{ productId, quantity }] }
      sold   : { 상품번호: 팔린 개수 }
   ========================================================= */
const memory = {};   // 브라우저가 저장을 막았을 때 대신 쓰는 임시 공간

function load(key, fallback) {
  try {
    const text = localStorage.getItem("lovelyshop." + key);
    if (text !== null) return JSON.parse(text);
  } catch (error) { /* 아래 임시 공간을 씁니다 */ }
  return key in memory ? JSON.parse(memory[key]) : fallback;
}

function save(key, value) {
  memory[key] = JSON.stringify(value);
  try { localStorage.setItem("lovelyshop." + key, memory[key]); } catch (error) { /* 임시 공간에는 남아 있습니다 */ }
}


/* =========================================================
   3. 도우미
   ========================================================= */
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const won = (number) => number.toLocaleString("ko-KR") + "원";
const point = (number) => number.toLocaleString("ko-KR") + "P";
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const categoryLink = (category) => "#/products?category=" + encodeURIComponent(category);

// 사용자가 입력한 글자가 HTML 로 실행되지 않게 바꿉니다
function safe(text) {
  const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(text).replace(/[&<>"']/g, (letter) => map[letter]);
}

function dateText(iso) {
  return new Date(iso).toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" });
}

let toastTimer;
function toast(message, link) {
  $("#toast").innerHTML = safe(message) + (link ? `<a href="${link.href}">${safe(link.text)}</a>` : "");
  $("#toast").classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("#toast").classList.remove("is-on"), 3500);
}

function setError(inputId, message) {
  const input = document.getElementById(inputId);
  const box = document.getElementById(inputId + "-error");
  box.textContent = message;
  input.setAttribute("aria-invalid", message ? "true" : "false");
  input.setAttribute("aria-describedby", box.id);
}

// [입력칸 id, 문제가 있으면 보여줄 말] 목록을 받아 표시하고, 모두 통과하면 true
function checkFields(rules) {
  rules.forEach(([id, message]) => setError(id, message));
  const firstWrong = rules.find(([, message]) => message);
  if (firstWrong) document.getElementById(firstWrong[0]).focus();
  return !firstWrong;
}


/* =========================================================
   4. 회원 · 포인트 · 등급
   ========================================================= */
function currentUser() {
  const id = load("session", null);
  return load("users", []).find((user) => user.id === id) || null;
}

// 비밀번호는 그대로 저장하지 않고 알아볼 수 없는 값으로 바꿔 저장합니다
async function hashPassword(password, salt) {
  const text = salt + ":" + password;
  if (window.crypto && crypto.subtle) {
    const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(bytes)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  }
  let hash = 5381;
  for (const letter of text) hash = ((hash * 33) ^ letter.codePointAt(0)) >>> 0;
  return "simple-" + hash.toString(16);
}

const userPoints = (userId) => load("points", []).filter((row) => row.userId === userId);
const pointBalance = (userId) => userPoints(userId).reduce((sum, row) => sum + row.amount, 0);
const userOrders = (userId) => load("orders", []).filter((order) => order.userId === userId);
const totalSpent = (userId) => userOrders(userId).reduce((sum, order) => sum + order.paid, 0);

function addPoints(userId, amount, reason) {
  if (amount === 0) return;
  const rows = load("points", []);
  rows.push({ id: newId(), userId, amount, reason, createdAt: new Date().toISOString() });
  save("points", rows);
}

function gradeOf(spent) {
  return [...GRADES].reverse().find((grade) => spent >= grade.minSpent);
}

function startSession(user) {
  save("session", user.id);
  // 로그인 전에 담아 둔 상품을 회원 장바구니로 옮깁니다
  const carts = load("carts", {});
  const guestItems = carts.guest || [];
  delete carts.guest;
  save("carts", carts);
  guestItems.forEach((item) => addToCart(item.productId, item.quantity));
  refreshHeader();
}

function logout() {
  save("session", null);
  $$("form").forEach((form) => form.reset());   // 이전 회원의 입력 내용을 지웁니다
  refreshHeader();
  toast("로그아웃했습니다.");
  if (location.hash === "#/" || location.hash === "") route();
  else location.hash = "#/";
}


/* =========================================================
   5. 상품 재고 · 장바구니
   ========================================================= */
const findProduct = (id) => PRODUCTS.find((product) => product.id === Number(id));
const stockOf = (product) => Math.max(0, product.stock - (load("sold", {})[product.id] || 0));
const cartKey = () => (currentUser() ? currentUser().id : "guest");

// 재고보다 많이 담긴 상품은 재고에 맞춰 돌려줍니다
function getCart() {
  return (load("carts", {})[cartKey()] || [])
    .map((item) => {
      const product = findProduct(item.productId);
      return product && { product, quantity: Math.min(item.quantity, stockOf(product)) };
    })
    .filter((item) => item && item.quantity > 0);
}

function setCart(items) {
  const carts = load("carts", {});
  carts[cartKey()] = items.map((item) => ({ productId: item.product.id, quantity: item.quantity }));
  save("carts", carts);
  refreshHeader();
}

const cartTotal = (items) => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

// 담은 뒤의 수량을 돌려줍니다. 재고가 모자라면 false
function addToCart(productId, quantity) {
  const product = findProduct(productId);
  if (!product) return false;
  const items = getCart();
  const found = items.find((item) => item.product.id === product.id);
  const wanted = (found ? found.quantity : 0) + quantity;
  const allowed = Math.min(wanted, stockOf(product));
  if (found) found.quantity = allowed;
  else if (allowed > 0) items.push({ product, quantity: allowed });
  setCart(items);
  return wanted <= allowed;
}

function changeQuantity(productId, quantity) {
  const items = getCart();
  const item = items.find((each) => each.product.id === productId);
  if (!item) return;
  const max = stockOf(item.product);
  if (quantity > max) toast(`지금은 ${max}개까지 담을 수 있습니다.`);
  item.quantity = Math.max(1, Math.min(quantity || 1, max));
  setCart(items);
  showCart();
}


/* =========================================================
   6. 화면 그리기
   ========================================================= */
function productCard(product) {
  return `<li class="product-card"><a href="#/product/${product.id}">
    <img src="${product.image}" alt="" width="800" height="800" loading="lazy">
    <p class="product-category">${product.category}</p>
    <p class="product-name">${product.name}</p>
    <p class="product-price">${won(product.price)}</p>
    ${stockOf(product) === 0 ? '<p class="sold-out">품절</p>' : ""}
  </a></li>`;
}

function quantityBox(id, value, max, name) {
  return `<div class="quantity" data-id="${id}" data-max="${max}">
    <button type="button" data-step="-1" aria-label="${name} 수량 줄이기" ${value <= 1 ? "disabled" : ""}>−</button>
    <input inputmode="numeric" value="${value}" maxlength="3" aria-label="${name} 수량">
    <button type="button" data-step="1" aria-label="${name} 수량 늘리기" ${value >= max ? "disabled" : ""}>+</button>
  </div>`;
}

function refreshHeader() {
  const user = currentUser();
  $$("[data-auth]").forEach((element) => {
    element.hidden = element.dataset.auth !== (user ? "member" : "guest");
  });
  $("#cart-count").textContent = getCart().reduce((sum, item) => sum + item.quantity, 0);
}

function showHome() {
  $("#home-dog").innerHTML = PRODUCTS.filter((product) => product.category.startsWith("강아지")).map(productCard).join("");
  $("#home-cat").innerHTML = PRODUCTS.filter((product) => product.category.startsWith("고양이")).map(productCard).join("");
  $("#grade-steps").innerHTML = GRADES.map((grade) => `<li class="grade-step">
    <span class="grade-name">${grade.name}</span>
    <span class="grade-rate">${grade.rate}%</span>
    <span class="grade-min">${grade.minSpent ? grade.minSpent / 10000 + "만원 이상" : "가입하면 바로"}</span>
  </li>`).join("");
}

function showProducts(params) {
  const category = CATEGORIES.includes(params.get("category")) ? params.get("category") : "";
  const query = (params.get("q") || "").trim();
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);

  const list = PRODUCTS.filter((product) => {
    const text = `${product.name} ${product.category} ${product.description}`.toLowerCase();
    return (!category || product.category === category) && words.every((word) => text.includes(word));
  });
  const sort = $("#sort").value;
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);

  const title = query ? `‘${query}’ 검색 결과` : category || "전체 상품";
  $("#products-title").textContent = title;
  $("#search-input").value = query;
  $("#result-count").textContent = `상품 ${list.length}개`;

  // 검색어를 유지한 채 분류만 바꿉니다
  $("#filters").innerHTML = ["", ...CATEGORIES].map((name) => {
    const next = new URLSearchParams();
    if (name) next.set("category", name);
    if (query) next.set("q", query);
    const href = "#/products" + (next.toString() ? "?" + next : "");
    return `<a href="${safe(href)}" ${name === category ? 'aria-current="true"' : ""}>${name || "전체"}</a>`;
  }).join("");

  $("#product-list").innerHTML = list.map(productCard).join("") ||
    `<li class="empty" style="grid-column: 1 / -1"><p>찾는 상품이 없습니다. 검색어를 줄이거나 다른 분류를 골라 보세요.</p>
     <a class="button" href="#/products">전체 상품 보기</a></li>`;
  return title;
}

function showProduct(id) {
  const product = findProduct(id);
  if (!product) {
    $("#view-product").innerHTML = `<h1>상품을 찾을 수 없습니다</h1>
      <a class="button" href="#/products">전체 상품 보기</a>`;
    return "상품을 찾을 수 없습니다";
  }
  const stock = stockOf(product);
  const specs = Object.entries(product.specs).map(([name, value]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`).join("");
  $("#view-product").innerHTML = `<div class="detail">
    <img src="${product.image}" alt="${product.name}" width="800" height="800">
    <div>
      <a class="product-category" href="${categoryLink(product.category)}">${product.category}</a>
      <h1>${product.name}</h1>
      <p class="detail-price">${won(product.price)}</p>
      <p class="detail-text">${product.description}</p>
      <dl class="spec">${specs}<div><dt>재고</dt><dd>${stock ? stock + "개" : "품절"}</dd></div></dl>
      ${stock
        ? `<div class="buy-row">${quantityBox("detail", 1, stock, product.name)}
           <button type="button" class="button" id="add-cart" data-id="${product.id}">장바구니 담기</button></div>`
        : '<button type="button" class="button button-full" disabled>품절</button>'}
    </div>
  </div>`;
  return product.name;
}

function showCart() {
  const items = getCart();
  if (!items.length) {
    $("#cart-body").innerHTML = `<div class="empty"><p>아직 담은 상품이 없습니다.</p>
      <a class="button" href="#/products">상품 보러 가기</a></div>`;
    return;
  }
  const rows = items.map(({ product, quantity }) => `<li class="cart-item">
    <img src="${product.image}" alt="" width="800" height="800">
    <div>
      <a class="cart-item-name" href="#/product/${product.id}">${product.name}</a>
      <p>${won(product.price)}</p>
      <div class="cart-item-controls">
        ${quantityBox(product.id, quantity, stockOf(product), product.name)}
        <button type="button" class="text-button" data-remove="${product.id}" aria-label="${product.name} 삭제">삭제</button>
      </div>
    </div>
    <p class="cart-item-sum">${won(product.price * quantity)}</p>
  </li>`).join("");
  $("#cart-body").innerHTML = `<div class="two-column">
    <ul>${rows}</ul>
    <div class="summary">
      <h2>합계</h2>
      <dl class="totals">
        <div><dt>상품 수량</dt><dd>${items.reduce((sum, item) => sum + item.quantity, 0)}개</dd></div>
        <div class="totals-final"><dt>합계 금액</dt><dd id="cart-total">${won(cartTotal(items))}</dd></div>
      </dl>
      <a class="button button-full" href="#/checkout">주문하기</a>
    </div>
  </div>`;
}

// 결제 금액 계산: 화면 표시와 실제 주문이 같은 계산을 씁니다
function checkoutNumbers() {
  const user = currentUser();
  const items = getCart();
  const total = cartTotal(items);
  const typed = Number($("#co-points").value.replace(/\D/g, "")) || 0;
  const used = Math.min(typed, pointBalance(user.id), total);
  const paid = total - used;
  const grade = gradeOf(totalSpent(user.id));
  return { user, items, total, used, paid, grade, earned: Math.floor(paid * grade.rate / 100) };
}

function refreshCheckout() {
  const { user, items, total, used, paid, grade, earned } = checkoutNumbers();
  $("#co-items").innerHTML = items.map(({ product, quantity }) =>
    `<li><span>${product.name} × ${quantity}</span><span>${won(product.price * quantity)}</span></li>`).join("");
  $("#co-points").value = used;
  $("#co-balance").textContent = `보유 ${point(pointBalance(user.id))}`;
  $("#co-total").textContent = won(total);
  $("#co-used").textContent = used ? "-" + point(used) : point(0);
  $("#co-paid").textContent = won(paid);
  $("#co-earn-label").textContent = `적립 예정 (${grade.name} ${grade.rate}%)`;
  $("#co-earn").textContent = point(earned);
}

function showCheckout() {
  $("#co-points").value = "0";
  if (!$("#co-name").value) $("#co-name").value = currentUser().name;
  refreshCheckout();
}

function showOrder(id, isNew) {
  const user = currentUser();
  const order = userOrders(user.id).find((each) => each.id === id);
  if (!order) {
    $("#view-order").innerHTML = `<h1>주문을 찾을 수 없습니다</h1><a class="button" href="#/mypage">마이페이지로 가기</a>`;
    return "주문을 찾을 수 없습니다";
  }
  const title = isNew ? "주문을 마쳤습니다" : "주문 내역";
  const nowGrade = gradeOf(totalSpent(user.id));
  const gradeUp = isNew && nowGrade.name !== order.gradeName
    ? ` 새 회원 등급은 ${nowGrade.name}입니다. 다음 주문부터 ${nowGrade.rate}%가 적립됩니다.` : "";
  $("#view-order").innerHTML = `<h1>${title}</h1><div class="order-box">
    <p class="order-lead">${isNew ? `체험 결제라 돈은 빠져나가지 않았습니다. ${point(order.earnedPoints)}를 적립했습니다.${gradeUp}`
      : `${dateText(order.createdAt)}에 체험 결제한 주문입니다.`}</p>
    <div class="summary">
      <h2>주문번호 ${order.id}</h2>
      <ul class="summary-items">${order.items.map((item) =>
        `<li><span>${safe(item.name)} × ${item.quantity}</span><span>${won(item.price * item.quantity)}</span></li>`).join("")}</ul>
      <dl class="totals">
        <div><dt>상품 합계</dt><dd>${won(order.total)}</dd></div>
        <div><dt>포인트 사용</dt><dd>${order.usedPoints ? "-" : ""}${point(order.usedPoints)}</dd></div>
        <div class="totals-final"><dt>결제 금액</dt><dd>${won(order.paid)}</dd></div>
        <div><dt>적립 포인트 (${order.gradeName} ${order.rate}%)</dt><dd>${point(order.earnedPoints)}</dd></div>
      </dl>
      <dl class="spec">
        <div><dt>받는 분</dt><dd>${safe(order.receiver)}</dd></div>
        <div><dt>연락처</dt><dd>${safe(order.phone)}</dd></div>
        <div><dt>주소</dt><dd>${safe(order.address)}</dd></div>
        ${order.memo ? `<div><dt>배송 요청</dt><dd>${safe(order.memo)}</dd></div>` : ""}
      </dl>
      <div class="order-actions">
        <a class="button" href="#/mypage">마이페이지로 가기</a>
        <a class="button button-line" href="#/products">쇼핑 계속하기</a>
      </div>
    </div></div>`;
  return title;
}

function showMypage() {
  const user = currentUser();
  const spent = totalSpent(user.id);
  const grade = gradeOf(spent);
  const next = GRADES.find((each) => each.minSpent > spent);
  const percent = next ? (spent - grade.minSpent) / (next.minSpent - grade.minSpent) * 100 : 100;
  const orders = userOrders(user.id).reverse();
  const points = userPoints(user.id).reverse();

  $("#view-mypage").innerHTML = `<h1>${safe(user.name)}님의 마이페이지</h1>
    <div class="member">
      <div class="member-grade">
        <h2>회원 등급</h2>
        <p class="member-big" id="my-grade">${grade.name}</p>
        <p>결제 금액의 ${grade.rate}% 적립</p>
        <div class="progress"><span style="width:${percent}%"></span></div>
        <p>${next ? `${won(next.minSpent - spent)}을 더 결제하면 ${next.name} 등급(${next.rate}%)입니다.` : "가장 높은 등급입니다."}</p>
      </div>
      <div>
        <h2>보유 포인트</h2>
        <p class="member-big" id="my-points">${point(pointBalance(user.id))}</p>
        <p>누적 결제 금액 ${won(spent)}</p>
        <p>${safe(user.email)}</p>
        <button type="button" class="text-button js-logout">로그아웃</button>
      </div>
    </div>
    <div class="my-section">
      <h2>주문 내역</h2>
      ${orders.length ? `<ul class="rows">${orders.map((order) => `<li>
          <a href="#/order/${order.id}">${safe(order.items[0].name)}${order.items.length > 1 ? ` 외 ${order.items.length - 1}종` : ""}
            <small>${dateText(order.createdAt)}</small><small>주문번호 ${order.id}</small></a>
          <strong>${won(order.paid)}</strong></li>`).join("")}</ul>`
        : '<p>아직 주문이 없습니다. <a href="#/products">상품 보러 가기</a></p>'}
    </div>
    <div class="my-section">
      <h2>포인트 내역</h2>
      <ul class="rows">${points.map((row) => `<li>
        <span>${safe(row.reason)}<small>${dateText(row.createdAt)}</small></span>
        <strong>${row.amount > 0 ? "+" : ""}${point(row.amount)}</strong></li>`).join("")}</ul>
    </div>`;
}


/* =========================================================
   7. 주소에 따라 화면 바꾸기
      예) #/products?category=강아지 먹이 → 상품 목록
   ========================================================= */
let justOrdered = null;   // 방금 마친 주문번호

function route() {
  const [path, queryText] = location.hash.replace(/^#\/?/, "").split("?");
  const [page, id] = path.split("/");
  const params = new URLSearchParams(queryText || "");
  const views = ["products", "product", "cart", "checkout", "order", "login", "signup", "mypage"];
  const view = views.includes(page) ? page : "home";
  const user = currentUser();

  // 회원만 볼 수 있는 화면
  if (!user && ["checkout", "order", "mypage"].includes(view)) {
    toast(view === "checkout" ? "주문하려면 로그인해 주세요." : "로그인하면 볼 수 있습니다.");
    location.replace("#/login?next=" + (view === "checkout" ? "checkout" : "mypage"));
    return;
  }
  if (user && ["login", "signup"].includes(view)) { location.replace("#/mypage"); return; }
  if (view === "checkout" && !getCart().length) { location.replace("#/cart"); return; }

  let title = "";
  if (view === "home") showHome();
  if (view === "products") title = showProducts(params);
  if (view === "product") title = showProduct(id);
  if (view === "cart") { title = "장바구니"; showCart(); }
  if (view === "checkout") { title = "체험 결제"; showCheckout(); }
  if (view === "order") { title = showOrder(id, justOrdered === id); justOrdered = null; }
  if (view === "mypage") { title = "마이페이지"; showMypage(); }
  if (view === "login" || view === "signup") {
    title = view === "login" ? "로그인" : "회원가입";
    const next = params.get("next");
    const tail = next ? "?next=" + encodeURIComponent(next) : "";
    $("#to-signup").href = "#/signup" + tail;
    $("#to-login").href = "#/login" + tail;
    $("#login-error").textContent = "";
  }
  if (view !== "products") $("#search-input").value = "";

  $$(".view").forEach((section) => { section.hidden = section.id !== "view-" + view; });
  $$("#category-nav a").forEach((link) => {
    const isHere = view === "products" && !params.get("q") && link.dataset.category === (params.get("category") || "");
    if (isHere) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
  });
  document.title = (title ? title + " | " : "") + "Lovely Dog & Cat Shop";
  refreshHeader();
  window.scrollTo(0, 0);
}

// 로그인·가입 뒤 원래 가려던 화면으로 보냅니다
function goNext() {
  const next = new URLSearchParams(location.hash.split("?")[1] || "").get("next");
  location.hash = next === "checkout" ? "#/checkout" : "#/mypage";
}


/* =========================================================
   8. 버튼과 입력 처리
   ========================================================= */
$("#skip-link").addEventListener("click", (event) => { event.preventDefault(); $("#main").focus(); });

$("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const query = $("#search-input").value.trim();
  location.hash = query ? "#/products?q=" + encodeURIComponent(query) : "#/products";
});

$("#sort").addEventListener("change", () => showProducts(new URLSearchParams(location.hash.split("?")[1] || "")));

document.addEventListener("click", (event) => {
  const target = event.target;
  if (target.closest(".js-logout")) logout();

  // 수량 − +
  const step = target.closest("[data-step]");
  if (step) {
    const box = step.closest(".quantity");
    const input = box.querySelector("input");
    applyQuantity(box, (Number(input.value) || 1) + Number(step.dataset.step), step.dataset.step);
  }

  // 장바구니 담기
  const add = target.closest("#add-cart");
  if (add) {
    const quantity = Number($("#view-product .quantity input").value) || 1;
    const link = { href: "#/cart", text: "장바구니 보기" };
    if (addToCart(add.dataset.id, quantity)) toast("장바구니에 담았습니다.", link);
    else toast("재고만큼만 담았습니다.", link);
  }

  // 장바구니 삭제
  const remove = target.closest("[data-remove]");
  if (remove) {
    setCart(getCart().filter((item) => item.product.id !== Number(remove.dataset.remove)));
    showCart();
    toast("상품을 삭제했습니다.");
    $("#main").focus({ preventScroll: true });
  }
});

document.addEventListener("change", (event) => {
  const box = event.target.closest(".quantity");
  if (box) applyQuantity(box, Number(event.target.value.replace(/\D/g, "")) || 1);
});

function applyQuantity(box, value, step) {
  if (box.dataset.id !== "detail") {
    changeQuantity(Number(box.dataset.id), value);
    // 다시 그린 뒤에도 누르던 버튼에 머물게 합니다
    const button = step && $(`#cart-body .quantity[data-id="${box.dataset.id}"] [data-step="${step}"]`);
    if (button) button.focus({ preventScroll: true });
    return;
  }
  const max = Number(box.dataset.max);
  if (value > max) toast(`지금은 ${max}개까지 담을 수 있습니다.`);
  const quantity = Math.max(1, Math.min(value, max));
  box.querySelector("input").value = quantity;
  box.querySelector('[data-step="-1"]').disabled = quantity <= 1;
  box.querySelector('[data-step="1"]').disabled = quantity >= max;
}

// 회원가입
$("#signup-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.target;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim().toLowerCase();
  const password = form.elements.password.value;
  const emailTaken = () => load("users", []).some((user) => user.email === email);

  const ok = checkFields([
    ["su-name", name ? "" : "이름을 입력해 주세요."],
    ["su-email", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "이메일을 name@example.com 형태로 입력해 주세요."
      : emailTaken() ? "이미 가입한 이메일입니다. 로그인해 주세요." : ""],
    ["su-password", password.length >= 8 ? "" : "비밀번호를 8자 이상 입력해 주세요."],
    ["su-password2", form.elements.password2.value === password ? "" : "위에 입력한 비밀번호와 다릅니다."]
  ]);
  if (!ok) return;

  const salt = newId();
  const passwordHash = await hashPassword(password, salt);
  if (emailTaken()) return;   // 버튼을 연달아 눌러도 한 번만 가입됩니다
  const user = { id: newId(), name, email, salt, passwordHash, createdAt: new Date().toISOString() };
  save("users", [...load("users", []), user]);
  addPoints(user.id, SIGNUP_POINTS, "회원가입 축하");
  startSession(user);
  form.reset();
  toast(`가입했습니다. ${point(SIGNUP_POINTS)}를 드렸습니다.`);
  goNext();
});

// 로그인
$("#login-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.target;
  const email = form.elements.email.value.trim().toLowerCase();
  const user = load("users", []).find((each) => each.email === email);
  const ok = user && user.passwordHash === await hashPassword(form.elements.password.value, user.salt);
  $("#login-error").textContent = ok ? "" : "이메일이나 비밀번호가 맞지 않습니다. 다시 확인해 주세요.";
  if (!ok) return;
  startSession(user);
  form.reset();
  toast(`${user.name}님, 로그인했습니다.`);
  goNext();
});

// 포인트 사용
$("#co-points").addEventListener("input", refreshCheckout);
$("#co-points-all").addEventListener("click", () => {
  $("#co-points").value = pointBalance(currentUser().id);
  refreshCheckout();
});

// 체험 결제
$("#checkout-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!currentUser() || !getCart().length) { route(); return; }
  const form = event.target;
  const value = (name) => form.elements[name].value.trim();
  const digits = value("phone").replace(/\D/g, "");
  const ok = checkFields([
    ["co-name", value("receiver") ? "" : "받는 분 이름을 입력해 주세요."],
    ["co-phone", /^0\d{8,10}$/.test(digits) ? "" : "연락처를 010-0000-0000 형태로 입력해 주세요."],
    ["co-address", value("address") ? "" : "주소를 입력해 주세요."]
  ]);
  if (!ok) return;

  // 다른 창에서 장바구니나 포인트가 바뀌었으면 새 금액을 먼저 보여줍니다
  const shownPaid = $("#co-paid").textContent;
  const { user, items, total, used, paid, grade, earned } = checkoutNumbers();
  if (won(paid) !== shownPaid) {
    refreshCheckout();
    toast("주문 금액이 바뀌었습니다. 확인한 뒤 다시 눌러 주세요.");
    return;
  }

  const now = new Date();
  const orders = load("orders", []);
  const day = now.getFullYear() + String(now.getMonth() + 1).padStart(2, "0") + String(now.getDate()).padStart(2, "0");
  const order = {
    id: day + "-" + String(orders.length + 1).padStart(4, "0"),
    userId: user.id,
    items: items.map(({ product, quantity }) => ({ productId: product.id, name: product.name, price: product.price, quantity })),
    total, usedPoints: used, paid, earnedPoints: earned,
    gradeName: grade.name, rate: grade.rate,
    receiver: value("receiver"), phone: value("phone"), address: value("address"), memo: value("memo"),
    createdAt: now.toISOString()
  };
  save("orders", [...orders, order]);
  addPoints(user.id, -used, `주문 ${order.id} 사용`);
  addPoints(user.id, earned, `주문 ${order.id} 적립`);
  const sold = load("sold", {});
  items.forEach(({ product, quantity }) => { sold[product.id] = (sold[product.id] || 0) + quantity; });
  save("sold", sold);
  setCart([]);
  form.reset();
  justOrdered = order.id;
  location.replace("#/order/" + order.id);
});


/* =========================================================
   9. 첫 화면 슬라이드
   ========================================================= */
const slides = $$(".slide");
const dots = $$(".slide-dot");
let slideNow = 0;
let slideTimer = null;

function showSlide(index) {
  slideNow = (index + slides.length) % slides.length;
  slides.forEach((slide, number) => slide.classList.toggle("is-active", number === slideNow));
  dots.forEach((dot, number) => {
    if (number === slideNow) dot.setAttribute("aria-current", "true"); else dot.removeAttribute("aria-current");
  });
  $("#hero").dataset.tone = slides[slideNow].dataset.tone;
}

function playSlides() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => showSlide(slideNow + 1), SLIDE_TIME);
  $("#slide-pause").textContent = "멈춤";
}

dots.forEach((dot, number) => dot.addEventListener("click", () => {
  showSlide(number);
  if (slideTimer) playSlides();   // 고른 사진부터 다시 6초를 셉니다
}));

$("#slide-pause").addEventListener("click", () => {
  if (!slideTimer) { playSlides(); return; }
  clearInterval(slideTimer);
  slideTimer = null;
  $("#slide-pause").textContent = "재생";
});


/* =========================================================
   10. 시작
   ========================================================= */
$("#category-nav").innerHTML = ["", ...CATEGORIES].map((name) =>
  `<li><a href="${name ? categoryLink(name) : "#/products"}" data-category="${name}">${name || "전체"}</a></li>`).join("");
window.addEventListener("hashchange", route);
window.addEventListener("storage", refreshHeader);   // 다른 창에서 바뀐 내용을 반영합니다
showSlide(0);
playSlides();
route();
