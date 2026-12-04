const orderForm = document.querySelector(".order-form");
const lunchCombos = Array.from(document.querySelectorAll(".combo"), combo =>
  Array.from(combo.children, item => item.dataset.category)
).filter(categories => !categories.includes("dessert"));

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

orderForm.addEventListener("submit", event => {
  const message = getOrderError();
  if (message) {
    event.preventDefault();
    showOrderError(message);
  } else if (!orderForm.reportValidity()) {
    event.preventDefault();
  }
});
