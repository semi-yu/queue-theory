import { PriorityQueue } from './priority_queue.mjs';

const fifo = (a, b) => {
    if (a.time - b.time === 0) return 0;
    return Math.trunc((a.time - b.time) / Math.abs(a.time - b.time));
}

class Timestampable {
    constructor(time) {
        this._t = time;
    }

    get time() { return this._t; }
}

class DES {
    construction(capacity) {
        this.fel = PriorityQueue(capacity, fifo);
    }
}

const simulation = new DES(8);