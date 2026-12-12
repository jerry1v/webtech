const orderForm = document.querySelector(".order-form");
const lunchCombos = [
  ["soup", "main_course", "salad", "drink"],
  ["soup", "main_course", "drink"],
  ["soup", "salad", "drink"],
  ["main_course", "salad", "drink"],
  ["main_course", "drink"]
];
function getOrderError() {
  const categories = [...selected.keys()].filter(category => category !== "dessert");
  if (lunchCombos.some(combo =>
    combo.length === categories.length && combo.every(category => selected.has(category))
  )) return "";

  if (!selected.size) return "Ничего не выбрано. Выберите блюда для заказа";

  const hasSoup = selected.has("soup");
  const hasMain = selected.has("main_course");
  const hasSalad = selected.has("salad");

  if (hasSoup && !hasMain && !hasSalad) return "Выберите главное блюдо/салат/стартер";
  if (hasSalad && !hasSoup && !hasMain) return "Выберите суп или главное блюдо";
  if (!hasSoup && !hasSalad && !hasMain) return "Выберите главное блюдо";
  return "Выберите напиток";
}

function showOrderError(message) {
  const dialog = document.createElement("dialog");
  dialog.className = "order-notice";
  dialog.setAttribute("aria-label", message);

  const text = document.createElement("p");
  text.textContent = message;

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Окей";
  button.addEventListener("click", () => {
    dialog.close();
    dialog.remove();
  });
  dialog.addEventListener("close", () => dialog.remove(), { once: true });

  dialog.append(text, button);
  document.body.append(dialog);
  dialog.showModal();
}


orderForm?.addEventListener("submit", async event => {
  event.preventDefault();
  const message = getOrderError();
  if (message) {
    showOrderError(message);
    return;
  }
  const time = orderForm.elements.delivery_time;
  const data = new FormData(orderForm);
  const scheduled = data.get("delivery_type") === "scheduled";
  time.required = scheduled;
  time.setCustomValidity("");
  if (scheduled && time.value) {
    const now = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Moscow", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).format(new Date());
    if (time.value < now) time.setCustomValidity("Выберите время не раньше текущего по Москве.");
  }
  if (!orderForm.reportValidity()) return;

  const order = {
    full_name: data.get("name"),
    email: data.get("email"),
    subscribe: Number(data.has("subscribe")),
    phone: data.get("phone"),
    delivery_address: data.get("address"),
    delivery_type: scheduled ? "by_time" : "now",
    comment: data.get("comment")
  };
  if (scheduled) order.delivery_time = time.value;
  for (const [category, dish] of selected) order[category + "_id"] = dish.id;

  const url = new URL("orders", apiBase);
  url.searchParams.set("api_key", sessionStorage.getItem("food-construct-api-key"));
  const button = orderForm.querySelector('button[type="submit"]');
  button.disabled = true;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(order)
    });
    const body = await response.text();
    const result = body.trim() ? JSON.parse(body) : null;
    if (!response.ok || result?.error) throw new Error(result?.error || "Сервер отклонил заказ.");
    selected.clear();
    saveCart();
    orderForm.reset();
    renderOrder();
    showOrderError("Заказ оформлен.");
  } catch (error) {
    showOrderError("Не удалось оформить заказ. " + error.message);
  } finally {
    button.disabled = false;
  }
});