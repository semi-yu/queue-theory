import { PriorityQueue } from './priority_queue.mjs';

const fifo = (a, b) => a.time - b.time;

class Timestampable {
    constructor(time) {
        this._time = time;
    }

    get time() { return this._time; }
}

class DES {
    constructor(
        queue,
        model,
        arrival_distribution,
        until
    ) {
        this.fel = queue;
        this.model = model;

        this.arrival_distribution = arrival_distribution;

        this.now = 0.0; this.until = until;

        // this.statics = statics;
    }

    add_event(event) {
        if (this.fel.is_full()) {
            throw new Error("Future Event List is full");
        }

        this.fel.push(event);
    }

    new_arrival(time) {
        return new ArrivalEvent(time, 'GET /index.html', undefined);
    }

    start() {
        let arrive = this.new_arrival(0.0);
        this.add_event(arrive);
    }

    step() {
        if (this.fel.is_empty()) {
            return false;
        }

        let current = this.fel.pop();
        console.log(current);
        // pseuodo-log
        // this.statics.log(current);
        this.tick(current.time);

        let next = this.model.adjacent_of(current.node);
        current.apply_to(this, next);

        return true;
    }

    tick(target_time) { this.now = target_time; }

    get future_event_list() { return this.fel; }
}

class Event extends Timestampable {
    constructor(time, content, target_node) {
        super(time);

        this._content = content;
        this._target_node = target_node;
    }

    apply_to(des, target_node) {
        throw Error("extend and implement");
    }

    get content() { return this._content; }
    get node() { return this._target_node; }
}

class ArrivalEvent extends Event {
    apply_to(des, target_node) {
        target_node.arrive(des, this);

        if (des.now < des.until) {
            let new_arrive = des.new_arrival(
                des.now + des.arrival_distribution.sample()
            );

            des.add_event(new_arrive);
        }
    }
}

class ServedEvent extends Event {
    apply_to(des, target_node) {
        target_node.serve(des, this);
    }
}

class MM1Node {
    constructor(service_distribution) {
        this.service_distribution = service_distribution;
    }

    adjacent_of(now) {
        // now 없다? 시스템 도착
        // now 있다? 다음 노드로 전이 그러나 현재는 단일노드모델
        if (now === undefined) return this;
        else return undefined;
    }

    arrive(des, event) {
        // 각 절차는 그 다음 절차의 기능을 수행
        let served_time = event.time + this.service_distribution.sample();
        let service = new ServedEvent(served_time, '200 ok', this);

        des.add_event(service);
    }

    serve(des, event) {
        // 나중에 전이가 되어야 함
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

const lambda =  5;
const mu     = 10;

const until = 2.0;

const arriving = new Distribution(lambda);
const  serving = new Distribution(mu);

const fel = new PriorityQueue(8, fifo);
const model    = new MM1Node(serving);

const simulation = new DES(fel, model, arriving, 2.0);
simulation.start();
simulation.step();
simulation.step();
simulation.step();
simulation.step();
simulation.step();