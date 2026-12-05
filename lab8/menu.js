const selected = new Map();
const grids = document.querySelectorAll(".dish-grid");

function saveCart() {
  const ids = [...selected.values()].map(dish => dish.id);
  if (ids.length) localStorage.setItem("food-construct-cart", JSON.stringify(ids));
  else localStorage.removeItem("food-construct-cart");
}

function renderOrder() {
  const total = [...selected.values()].reduce((sum, dish) => sum + dish.price, 0);
  const panel = document.querySelector("#checkout-panel");
  if (panel) {
    panel.hidden = !selected.size;
    document.querySelector("#checkout-total").textContent = "Итого: " + total + " ₽";
    const link = document.querySelector("#checkout-link");
    const error = getOrderError();
    if (error) link.removeAttribute("href");
    else link.href = "checkout.html";
    link.setAttribute("aria-disabled", String(Boolean(error)));
    for (const card of document.querySelectorAll("[data-dish]")) {
      const active = selected.get(card.closest(".dish-grid").dataset.category)?.keyword === card.dataset.dish;
      card.classList.toggle("selected", active);
      card.querySelector("button").setAttribute("aria-pressed", String(active));
    }
    return;
  }

  const cart = document.querySelector("#cart-grid");
  cart.replaceChildren();
  document.querySelector("#cart-empty").hidden = selected.size > 0;
  document.querySelector("#empty-order").hidden = true;
  document.querySelector("#order-details").hidden = false;
  document.querySelector("#order-total").textContent = total + " ₽";
  for (const line of document.querySelectorAll("#order-details span[id]:not(#order-total)")) {
    const category = line.id.slice("order-".length);
    const dish = selected.get(category);
    line.textContent = dish ? dish.name + " " + dish.price + " ₽"
      : category === "main_course" ? "Не выбрано" : "Не выбран";
    if (!dish) continue;
    const card = createCard(dish);
    const button = card.querySelector("button");
    button.textContent = "Удалить";
    button.setAttribute("aria-label", "Удалить " + dish.name);
    button.addEventListener("click", () => {
      selected.delete(category);
      saveCart();
      renderOrder();
    });
    cart.append(card);
  }
}

function renderMenu(dishes) {
  let ids;
  try {
    ids = JSON.parse(localStorage.getItem("food-construct-cart")) ?? [];
  } catch {
    ids = [];
  }
  for (const dish of dishes) {
    if (Array.isArray(ids) && ids.includes(dish.id)) selected.set(dish.category, dish);
  }
  if (document.querySelector("#checkout-panel")) renderCatalog(dishes);
  else renderOrder();
}
function createCard(dish) {
  const card = document.createElement("div");
  card.className = "dish-card";
  card.dataset.dish = dish.keyword;
  card.dataset.kind = dish.kind;
  const image = document.createElement("img");
  image.src = dish.image;
  image.alt = dish.name;
  card.append(image);

  for (const [className, value] of [
    ["dish-price", dish.price + " ₽"],
    ["dish-name", dish.name],
    ["dish-weight", dish.count]
  ]) {
    const paragraph = document.createElement("p");
    paragraph.className = className;
    paragraph.textContent = value;
    card.append(paragraph);
  }
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Добавить";
  button.setAttribute("aria-label", "Добавить в заказ: " + dish.name);
  card.append(button);
  return card;
}

function renderCatalog(dishes) {
  for (const grid of grids) {
    const categoryDishes = dishes.filter(dish => dish.category === grid.dataset.category);
    categoryDishes.sort((a, b) => a.name.localeCompare(b.name, "ru"));
    for (const dish of categoryDishes) {
      grid.append(createCard(dish));
    }
    const filters = grid.previousElementSibling;
    filters.addEventListener("click", event => {
      const button = event.target.closest("[data-kind]");
      if (!button) return;
      const kind = button.classList.contains("active") ? null : button.dataset.kind;
      for (const filter of filters.children) {
        const active = filter.dataset.kind === kind;
        filter.classList.toggle("active", active);
        filter.setAttribute("aria-pressed", String(active));
      }
      for (const card of grid.children) {
        card.hidden = kind !== null && card.dataset.kind !== kind;
      }
    });
    grid.addEventListener("click", event => {
      const card = event.target.closest("[data-dish]");
      if (!card) return;
      const dish = dishes.find(item => item.keyword === card.dataset.dish);
      selected.set(dish.category, dish);
      saveCart();
      renderOrder();
    });
  }
  renderOrder();
}

