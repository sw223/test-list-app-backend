class BatchQueue {
  constructor(intervalMs) {
    this.intervalMs = intervalMs;
    this.queue =[];
    setInterval(() => this.flush(), this.intervalMs);
  }

  enqueue(operationKey, executeFn) {
    return new Promise((resolve, reject) => {
      this.queue.push({ operationKey, executeFn, resolve, reject });
    });
  }

  async flush() {
    if (this.queue.length === 0) return;

    const currentBatch = this.queue;
    this.queue =[];

    const operationsByKey = new Map();

    for (const item of currentBatch) {
      if (!operationsByKey.has(item.operationKey)) {
        operationsByKey.set(item.operationKey, {
          executeFn: item.executeFn,
          callbacks:[]
        });
      }
      operationsByKey.get(item.operationKey).callbacks.push({
        resolve: item.resolve,
        reject: item.reject
      });
    }


    for (const [key, op] of operationsByKey.entries()) {
      try {
        const result = await op.executeFn();
        op.callbacks.forEach(cb => cb.resolve(result));
      } catch (error) {
        op.callbacks.forEach(cb => cb.reject(error));
      }
    }
  }
}

module.exports = BatchQueue;
