const db = require('../store/db');

class ItemsService {
  _paginateAndFilter(list, search = '', offset = 0, limit = 20) {
    const result = [];
    let matchCount = 0;

    for (let i = 0; i < list.length; i++) {
      // Если поиск пустой или подстрока найдена
      if (!search || list[i].includes(search)) {
        // Пропускаем элементы до достижения offset
        if (matchCount >= offset) {
          result.push(list[i]);
        }
        matchCount++;

        // Как только набрали лимит (20) — прерываем цикл (экономия CPU)
        if (result.length === limit) break;
      }
    }
    return result;
  }

  getUnselected(search, offset, limit) {
    return this._paginateAndFilter(db.unselected, search, offset, limit);
  }

  getSelected(search, offset, limit) {
    return this._paginateAndFilter(db.selected, search, offset, limit);
  }

  addItem(id) {
    if (db.globalIds.has(id)) {
      throw new Error('Элемент с таким ID уже существует');
    }
    db.globalIds.add(id);
    db.unselected.unshift(id); // Добавляем в начало списка
    return {success: true, id};
  }

  selectItem(id, insertBeforeId = null) {
    if (!db.globalIds.has(id)) throw new Error('ID не найден');

    // Удаляем из левого списка (если он там есть)
    const unselectedIndex = db.unselected.indexOf(id);
    if (unselectedIndex !== -1) {
      db.unselected.splice(unselectedIndex, 1);
    }

    // Удаляем из правого списка (если он там есть — актуально для Drag&Drop)
    const selectedIndex = db.selected.indexOf(id);
    if (selectedIndex !== -1) {
      db.selected.splice(selectedIndex, 1);
    }

    // Вставляем в правое окно перед определенным элементом (сортировка)
    if (insertBeforeId) {
      const insertIdx = db.selected.indexOf(insertBeforeId);
      if (insertIdx !== -1) {
        db.selected.splice(insertIdx, 0, id);
        return {success: true, id};
      }
    }

    // Если insertBeforeId не передан или не найден, вставляем в конец
    db.selected.push(id);
    return {success: true, id};
  }

  unselectItem(id) {
    if (!db.globalIds.has(id)) throw new Error('ID не найден');

    const selectedIndex = db.selected.indexOf(id);
    if (selectedIndex !== -1) {
      db.selected.splice(selectedIndex, 1);
      db.unselected.unshift(id); // Возвращаем в левое окно наверх
    }
    return {success: true, id};
  }

  // Метод-алиас для наглядности (логика D&D идентична логике выбора элемента с указанием позиции)
  reorderSelected(id, insertBeforeId) {
    return this.selectItem(id, insertBeforeId);
  }
}

module.exports = new ItemsService();
