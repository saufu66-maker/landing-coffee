// ============================================
// Партия — интерактив
// 1. Статус «открыто / закрыто» по времени
// 2. Фильтр меню по категориям
// ============================================

// ---------- 1. Статус кофейни ----------

const OPEN_HOUR = 8;   // открываемся в 8:00
const CLOSE_HOUR = 21; // закрываемся в 21:00

function updateStatus() {
  const statusEl = document.getElementById("status");
  if (!statusEl) return;

  const now = new Date();
  const hour = now.getHours();
  const isOpen = hour >= OPEN_HOUR && hour < CLOSE_HOUR;

  if (isOpen) {
    statusEl.textContent = `открыто до ${CLOSE_HOUR}:00`;
    statusEl.classList.add("is-open");
    statusEl.classList.remove("is-closed");
  } else {
    statusEl.textContent = `закрыто, откроемся в ${OPEN_HOUR}:00`;
    statusEl.classList.add("is-closed");
    statusEl.classList.remove("is-open");
  }
}

updateStatus();
// Обновляем статус раз в минуту
setInterval(updateStatus, 60 * 1000);

// ---------- 2. Фильтр меню ----------

const filterButtons = document.querySelectorAll(".filters button");
const menuItems = document.querySelectorAll(".menu-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;

    // Выделяем только нажатую кнопку
    filterButtons.forEach((b) => b.setAttribute("aria-selected", "false"));
    button.setAttribute("aria-selected", "true");

    // Показываем подходящие позиции, остальные скрываем
    menuItems.forEach((item) => {
      const matches = category === "all" || item.dataset.cat === category;
      item.hidden = !matches;
    });
  });
});
