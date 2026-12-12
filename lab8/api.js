const apiBase = "https://web-basics-api-gagashaggy.msk1.amvera.tech/labs/api/";

function dishImageUrl(path, apiKey) {
  const url = new URL(path, apiBase);
  if (url.origin === new URL(apiBase).origin) {
    url.searchParams.set("api_key", apiKey);
  }
  return url.href;
}

async function loadDishes(apiKey) {
  const url = new URL("dishes/default", apiBase);
  url.searchParams.set("api_key", apiKey);
  const response = await fetch(url);
  if (!response.ok) throw new Error(String(response.status));

  const dishes = await response.json();
  if (!Array.isArray(dishes) || !dishes.length) throw new Error("empty");

  const categories = {
    "main-course": "main_course",
    beverage: "drink",
    beverages: "drink",
    "salad-starter": "salad",
    salads_starters: "salad",
    dessert: "dessert",
    desserts: "dessert"
  };
  return dishes.map(dish => ({
    ...dish,
    category: categories[dish.category] ?? dish.category,
    image: dishImageUrl(dish.image, apiKey),
    price: Number(dish.price)
  }));
}

document.addEventListener("DOMContentLoaded", () => {
  const accessForm = document.querySelector("#menu-access");
  const keyInput = document.querySelector("#api-key");
  const loadButton = accessForm.querySelector("button");
  const status = document.querySelector("#menu-status");
  const orderButton = document.querySelector('.order-form button[type="submit"]');
  if (orderButton) orderButton.disabled = true;

  async function showMenu(key) {
    loadButton.disabled = true;
    status.textContent = "Загружаем меню…";
    try {
      renderMenu(await loadDishes(key));
      sessionStorage.setItem("food-construct-api-key", key);
      keyInput.value = "";
      accessForm.hidden = true;
      if (orderButton) orderButton.disabled = false;
      status.textContent = "";
    } catch (error) {
      accessForm.hidden = false;
      status.textContent = ["401", "403"].includes(error.message)
        ? "Сервер отклонил ключ. Проверьте ключ в СДО и попробуйте снова."
        : "Не удалось загрузить меню. Попробуйте ещё раз.";
    } finally {
      loadButton.disabled = false;
    }
  }

  accessForm.addEventListener("submit", event => {
    event.preventDefault();
    const key = keyInput.value.trim();
    if (key) showMenu(key);
  });

  const key = sessionStorage.getItem("food-construct-api-key");
  if (key) showMenu(key);
  else accessForm.hidden = false;
});
