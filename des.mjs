import { PriorityQueue } from './priority_queue.mjs';

const fifo = (a, b) => a.time - b.time;

class Timestampable {
    constructor(time) {
        this._time = time;
    }

    get time() { return this._time; }
}

class Job extends Timestampable {
    static next_id = 1;

    constructor(arrival_time, content) {
        super(arrival_time);

        this._id = Job.next_id++;

        this._content      = content;
        this._customer     = `192.168.10.${this._id}`;
    }

    get id() { return this._id; }
    get arrival_time() { return this.time; }
    get content() { return this._content; }
    get customer() { return this._customer; }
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

        this.arrival_distribution  = arrival_distribution;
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
        let job = new Job(time, 'GET /index.html');

        return new ArrivalEvent(undefined, time, job);
    }

    start() {
        let arrive = this.new_arrival(this.arrival_distribution.sample());
        this.add_event(arrive);
    }

    step() {
        if (this.fel.is_empty()) {
            return false;
        }

        let current = this.fel.pop();
        console.log(current); // this.statics.log(current);

        this.tick(current.time);

        current.apply_to(this);

        return true;
    }

    tick(target_time) { this.now = target_time; }

    get future_event_list() { return this.fel; }
}


class Event extends Timestampable {
    constructor(current_node, time, job) {
        super(time);

        this._current_node = current_node;
        this._job = job;
    }

    apply_to(des) {
        throw Error("extend and implement");
    }

    get job() { return this._job; }
    get current_node() { return this._current_node; }
}

class ArrivalEvent extends Event {
    apply_to(des) {
        let next_node = des.model.adjacent_of(this.current_node);
        next_node.arrive(des, this);

        if (des.now < des.until) {
            let new_arrive = des.new_arrival(
                des.now + des.arrival_distribution.sample()
            );

            des.add_event(new_arrive);
        }
    }
}

class ServedEvent extends Event {
    apply_to(des) {
        let next_node = des.model.adjacent_of(this.current_node);
        next_node.serve(des, this);
    }
}

class MM1Node {
    constructor(service_distribution, capacity) {
        this.service_distribution = service_distribution;

        this._wait_queue = new PriorityQueue(capacity + 1, fifo);

        this._is_processing = false;
    }

    adjacent_of(current_node) {
        // now 없다? 시스템 도착
        // now 있다? 다음 노드로 전이 그러나 현재는 단일노드모델
        if (current_node === undefined) return this;
        else return this;
    }

    // 모든 Event는 '어떤 특정 시작에 일어날 사건' 으로 이해할 수 있음
    // 따라서, 각 Event에 대한 절차(Node의 대응 함수)는 해당 절차를 수행해도 된다.

    arrive(des, event) {
        let arrived_job = event.job;

        if (!this._is_processing) {
            this._is_processing = true;

            let served_time = event.time + this.service_distribution.sample();
            let next_node = this.adjacent_of(event.current_node);
            des.add_event(new ServedEvent(next_node, served_time, arrived_job));

            return;
        }
        
        if (!this._wait_queue.push(arrived_job)) {
            console.log("job discarded");
        }
    }

    serve(des, event) {
        if (this._wait_queue.is_empty()) {
            this._is_processing = false;
        }
        else {
            let current_job = this._wait_queue.pop();

            let served_time = des.now + this.service_distribution.sample();
            let next_node = this.adjacent_of(event.current_node);
            des.add_event(new ServedEvent(next_node, served_time, current_job));
        }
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