const itemsService = require('../services/items.service');
const BatchQueue = require('../utils/BatchQueue');

const addQueue = new BatchQueue(10000);
const opsQueue = new BatchQueue(1000);

class ItemsController {

  async getUnselected(req, res) {
    const {search = '', offset = 0, limit = 20} = req.query;

    const opKey = `get_unselected_${search}_${offset}_${limit}`;

    try {
      const data = await opsQueue.enqueue(opKey, () =>
        itemsService.getUnselected(search, Number(offset), Number(limit))
      );
      res.json(data);
    } catch (error) {
      res.status(500).json({error: error.message});
    }
  }

  async getSelected(req, res) {
    const {search = '', offset = 0, limit = 20} = req.query;
    const opKey = `get_selected_${search}_${offset}_${limit}`;

    try {
      const data = await opsQueue.enqueue(opKey, () =>
        itemsService.getSelected(search, Number(offset), Number(limit))
      );
      res.json(data);
    } catch (error) {
      res.status(500).json({error: error.message});
    }
  }

  async addItem(req, res) {
    const {id} = req.body;
    if (!id) return res.status(400).json({error: 'ID обязателен'});

    const opKey = `add_item_${id}`;
    try {
      const data = await addQueue.enqueue(opKey, () => itemsService.addItem(String(id)));
      res.json(data);
    } catch (error) {
      res.status(400).json({error: error.message});
    }
  }

  async selectItem(req, res) {
    const {id, insertBeforeId} = req.body;
    if (!id) return res.status(400).json({error: 'ID обязателен'});

    const opKey = `select_item_${id}_${insertBeforeId || 'end'}`;
    try {
      const data = await opsQueue.enqueue(opKey, () =>
        itemsService.selectItem(String(id), insertBeforeId ? String(insertBeforeId) : null)
      );
      res.json(data);
    } catch (error) {
      res.status(400).json({error: error.message});
    }
  }

  async unselectItem(req, res) {
    const {id} = req.body;
    if (!id) return res.status(400).json({error: 'ID обязателен'});

    const opKey = `unselect_item_${id}`;
    try {
      const data = await opsQueue.enqueue(opKey, () => itemsService.unselectItem(String(id)));
      res.json(data);
    } catch (error) {
      res.status(400).json({error: error.message});
    }
  }

  async reorderSelected(req, res) {
    const {id, insertBeforeId} = req.body;
    if (!id) return res.status(400).json({error: 'ID обязателен'});

    const opKey = `reorder_item_${id}_${insertBeforeId || 'end'}`;
    try {
      const data = await opsQueue.enqueue(opKey, () =>
        itemsService.reorderSelected(String(id), insertBeforeId ? String(insertBeforeId) : null)
      );
      res.json(data);
    } catch (error) {
      res.status(400).json({error: error.message});
    }
  }
}

module.exports = new ItemsController();
