const globalIds = new Set();
const unselected = [];
const selected = [];

console.log("Инициализация in-memory базы данных (1 000 000 элементов)...");
for (let i = 1; i <= 1000000; i++) {
  const idStr = String(i);
  globalIds.add(idStr);
  unselected.push(idStr);
}
console.log("База данных успешно инициализирована.");

module.exports = {
  globalIds,
  unselected,
  selected
};
