import { PriorityQueue } from './priority_queue.mjs';

const fifo = (a, b) => {
    if (a.time - b.time === 0) return 0;
    return Math.trunc((a.time - b.time) / Math.abs(a.time - b.time));
}

class Timestampable {
    constructor(time) {
        this._time = time;
    }

    get time() { return this._time; }
}

class DES {
    constructor(queue, model) {
        this.fel = queue;
        this.model = model;

        this.now = 0.0;

        // this.statics = statics;
    }

    start() {
        this.fel.push(
            new ArrivalEvent(this.now, 'GET /index.html'));
    }

    step(until) {
        if (this.fel.is_empty()) {
            return false;
        }

        let current = this.fel.pop();
        // this.statics.log(current);  // log
        console.log(current);

        let next = this.model.adjacent_of(current.now);
        current.apply_to(this.fel, next);

        this.tick(current.time);
        return true;
    }

    tick(targ) {
        this.now = targ;
    }
}

class Event extends Timestampable {
    constructor(time, content, target_node) {
        super(time);

        this._content = content;
        this._target_node = target_node;
    }

    apply_to(fel, target_node) {
        throw Error("extend and implement");
    }

    get content() { return this._content; }
    get node() { return this._target_node; }
}

class ArrivalEvent extends Event {
    apply_to(fel, target_node) {
        target_node.arrive(fel, this);
    }
}

class ServedEvent extends Event {
    apply_to(fel, target_node) {
        target_node.serve(fel, this);
    }
}

class MM1Node {
    constructor(distribution) {
        this.distribution = distribution;
    }

    adjacent_of(now) {
        // now 없다? 시스템 도착
        // now 있다? 다음 노드로 전이 그러나 현재는 단일노드모델
        if (now === undefined) return this;
        else return undefined;
    }

    arrive(fel, event) {
        let served_time = event.time + this.distribution.sample();

        let service = new ServedEvent(served_time, '200 ok', this);
        fel.push(service);
    }

    serve(fel, event) {
        return;
    }
}

class Distribution {
    constructor(mean) {
        this.mean = mean;
    }

    sample() {
        let x = Math.random();
        let y = -Math.log(1 - x) / this.mean;

        return y;
    }
}

const lambda =  2;
const mu     = 10;

const arriving = new Distribution(lambda);

const fel = new PriorityQueue(8, fifo);
const model    = new MM1Node(arriving);

const simulation = new DES(fel, model);
simulation.start();
simulation.step();
simulation.step();
simulation.step();
