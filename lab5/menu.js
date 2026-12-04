const selected = new Map();
const grids = document.querySelectorAll(".dish-grid");

function renderOrder() {
  document.querySelector("#empty-order").hidden = selected.size > 0;
  document.querySelector("#order-details").hidden = selected.size === 0;
  let total = 0;

  for (const grid of grids) {
    const category = grid.dataset.category;
    const dish = selected.get(category);
    const line = document.querySelector("#order-" + category);
    if (dish) {
      line.textContent = dish.name + " " + dish.price + " ₽";
      total += dish.price;
    } else {
      line.textContent = category === "drink" ? "Напиток не выбран" : "Блюдо не выбрано";
    }

    for (const card of grid.children) {
      const active = card.dataset.dish === dish?.keyword;
      card.classList.toggle("selected", active);
      card.querySelector("button").setAttribute("aria-pressed", String(active));
    }
  }
  document.querySelector("#order-total").textContent = total + " ₽";
}

function createCard(dish) {
  const card = document.createElement("div");
  card.className = "dish-card";
  card.dataset.dish = dish.keyword;
  card.dataset.kind = dish.kind;
  if (dish.image) {
    const image = document.createElement("img");
    image.src = dish.image;
    image.alt = dish.name;
    card.append(image);
  } else {
    const icon = document.createElement("div");
    icon.className = "dish-illustration";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = dish.icon;
    card.append(icon);
  }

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
    renderOrder();
  });
}

document.querySelector(".order-form").addEventListener("reset", () => {
  selected.clear();
  renderOrder();
});
renderOrder();
