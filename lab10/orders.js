const apiBase = "https://web-basics-api-gagashaggy.msk1.amvera.tech/labs/api/";
const keyName = "food-construct-api-key";
const access = document.querySelector("#orders-access");
const status = document.querySelector("#orders-status");
const list = document.querySelector("#orders-list");
const dishFields = ["soup_id", "main_course_id", "salad_id", "drink_id", "dessert_id"];
const fields = [
  ["full_name", "Имя", "text"], ["email", "Email", "email"],
  ["phone", "Телефон", "tel"], ["delivery_address", "Адрес доставки", "text"],
  ["delivery_type", "Тип доставки", "select"], ["delivery_time", "Время доставки", "time"],
  ["comment", "Комментарий", "textarea"]
];
let key = sessionStorage.getItem(keyName);
let orders = [];
let dishes = new Map();

async function request(path, method = "GET", data) {
  const url = new URL(path, apiBase);
  url.searchParams.set("api_key", key);
  const options = { method };
  if (data) {
    options.headers = { "Content-Type": "application/json" };
    options.body = JSON.stringify(data);
  }
  const response = await fetch(url, options);
  const body = await response.text();
  const result = body.trim() ? JSON.parse(body) : null;
  if (!response.ok || result?.error) throw new Error(result?.error || "Ошибка сервера " + response.status);
  return result;
}

function element(tag, text) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}

function button(text, action) {
  const control = element("button", text);
  control.type = "button";
  control.addEventListener("click", action);
  return control;
}

function delivery(order) {
  return order.delivery_type === "by_time"
    ? String(order.delivery_time ?? "").slice(0, 5)
    : "Как можно скорее (с 7:00 до 23:00)";
}

function created(order) {
  return new Date(order.created_at).toLocaleString("ru-RU", { timeZone: "Europe/Moscow" });
}

function composition(order) {
  const items = dishFields.filter(field => Number(order[field]) > 0)
    .map(field => dishes.get(Number(order[field])));
  return {
    names: items.map(dish => dish?.name ?? "Блюдо недоступно").join(", "),
    total: items.every(Boolean) ? items.reduce((sum, dish) => sum + Number(dish.price), 0) + " ₽" : "—"
  };
}

function renderOrders() {
  orders.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  list.replaceChildren();
  orders.forEach((order, index) => {
    const row = list.insertRow();
    const { names, total } = composition(order);
    for (const value of [index + 1, created(order), names, total, delivery(order)]) {
      row.insertCell().textContent = value;
    }
    row.insertCell().append(
      button("Подробнее", () => openOrder(order, "view")),
      button("Редактирование", () => openOrder(order, "edit")),
      button("Удаление", () => openOrder(order, "delete"))
    );
  });
}

function editFields(form, order) {
  for (const [name, title, type] of fields) {
    const label = element("label", title);
    const input = element(type === "select" || type === "textarea" ? type : "input");
    input.name = name;
    if (input.tagName === "INPUT") input.type = type;
    if (type === "select") input.append(new Option("Как можно скорее", "now"), new Option("К указанному времени", "by_time"));
    input.required = !["time", "textarea"].includes(type);
    input.value = type === "time" ? String(order[name] ?? "").slice(0, 5) : order[name] ?? "";
    label.append(input);
    form.append(label);
  }
  const time = form.elements.delivery_time;
  time.max = "23:00";
  time.step = "300";
  function updateTime() {
    time.disabled = form.elements.delivery_type.value !== "by_time";
    time.required = !time.disabled;
    time.min = "07:00";
  }
  form.elements.delivery_type.addEventListener("change", updateTime);
  updateTime();
}

function openOrder(order, mode) {
  const dialog = element("dialog");
  dialog.className = "order-dialog";
  const title = { view: "Подробнее о заказе", edit: "Редактирование заказа", delete: "Удаление заказа" }[mode];
  dialog.setAttribute("aria-label", title);
  const close = button("×", () => dialog.close());
  close.className = "dialog-close";
  close.setAttribute("aria-label", "Закрыть");
  dialog.append(element("h2", title), close);
  dialog.addEventListener("close", () => dialog.remove(), { once: true });

  if (mode === "view") {
    const { names, total } = composition(order);
    const details = [["Номер заказа", order.id], ["Дата оформления", created(order)],
      ...fields.filter(([name]) => !name.startsWith("delivery_") || name === "delivery_address")
        .map(([name, label]) => [label, order[name]]),
      ["Доставка", delivery(order)], ["Подписка", Number(order.subscribe) ? "Да" : "Нет"],
      ["Состав заказа", names], ["Стоимость", total]];
    const description = element("dl");
    for (const [label, value] of details) description.append(element("dt", label), element("dd", value || "—"));
    dialog.append(description, button("Ок", () => dialog.close()));
  } else {
    const form = element("form");
    if (mode === "edit") editFields(form, order);
    else form.append(element("p", "Удалить заказ №" + order.id + "?"));
    const feedback = element("p");
    feedback.setAttribute("role", "alert");
    const confirm = element("button", mode === "edit" ? "Сохранить" : "Да");
    confirm.type = "submit";
    form.append(feedback, confirm, button("Отмена", () => dialog.close()));
    form.addEventListener("submit", async event => {
      event.preventDefault();
      const data = mode === "edit" ? Object.fromEntries(new FormData(form)) : undefined;
      if (data?.delivery_type === "by_time") {
        const now = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Europe/Moscow", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
        }).format(new Date());
        if (data.delivery_time < now && data.delivery_time !== String(order.delivery_time).slice(0, 5)) {
          feedback.textContent = "Выберите время не раньше текущего по Москве.";
          return;
        }
      }
      confirm.disabled = true;
      feedback.textContent = "";
      try {
        const result = await request("orders/" + order.id, mode === "edit" ? "PUT" : "DELETE", data);
        if (mode === "edit") Object.assign(order, data, result);
        else orders = orders.filter(item => item.id !== order.id);
        renderOrders();
        dialog.close();
        status.textContent = mode === "edit" ? "Заказ успешно изменён." : "Заказ успешно удалён.";
      } catch (error) {
        feedback.textContent = "Не удалось выполнить действие. " + error.message;
      } finally {
        confirm.disabled = false;
      }
    });
    dialog.append(form);
  }
  document.body.append(dialog);
  dialog.showModal();
}

async function loadOrders() {
  status.textContent = "Загружаем заказы…";
  const submit = access.querySelector("button");
  submit.disabled = true;
  try {
    const [history, menu] = await Promise.all([request("orders"), request("dishes/default")]);
    orders = history ?? [];
    if (!Array.isArray(orders)) throw new Error("Некорректный формат истории заказов.");
    dishes = new Map(menu.map(dish => [Number(dish.id), dish]));
    sessionStorage.setItem(keyName, key);
    access.hidden = true;
    access.reset();
    renderOrders();
    status.textContent = orders.length ? "" : "Заказов пока нет.";
  } catch (error) {
    status.textContent = "Не удалось загрузить заказы. " + error.message;
    access.hidden = false;
  } finally {
    submit.disabled = false;
  }
}

access.addEventListener("submit", event => {
  event.preventDefault();
  key = access.querySelector("input").value.trim();
  if (key) loadOrders();
});
if (key) loadOrders();
else access.hidden = false;
