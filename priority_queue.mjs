export class PriorityQueue {
    constructor(capacity, compare) {
        this._struct = [];

        this._capacity = capacity;
        this._rear = 1;

        this._compare = compare;

        this.extend(this._capacity);

        if (this._struct.length !== this._capacity + 1) throw Error("(1)");
    }

    push(elem) {
        if (this._rear > this._capacity) return false;

        this._struct[this._rear] = elem;
        this.percolate_up(this._rear);
        this._rear += 1;

        return true;
    }

    pop() {
        if (this._rear === 1) return undefined;

        const result = this._struct[1];
        this._rear -= 1;

        this._struct[1] = this._struct[this._rear];
        this._struct[this._rear] = undefined;

        this.percolate_down(1);

        return result;
    }

    percolate_up(curr) {
        if (curr === 1) return;
        
        const parent = Math.floor(curr / 2);

        if (this._compare(this._struct[curr], this._struct[parent]) < 0) {
            let temp = this._struct[parent];

            this._struct[parent] = this._struct[curr];
            this._struct[curr] = temp;
            
            return this.percolate_up(parent);
        }
    }

    percolate_down(curr) {
        let target = curr;
        const left = 2 * curr;
        const right = 2 * curr + 1;

        if (left < this._rear
        &&  this._compare(this._struct[left], this._struct[target]) < 0) {
            target = left;
        }

        if (right < this._rear
        &&  this._compare(this._struct[right], this._struct[target]) < 0) {
            target = right;
        }

        if (target !== curr) {
            const temp = this._struct[curr];

            this._struct[curr] = this._struct[target];
            this._struct[target] = temp;

            return this.percolate_down(target);
        }
    }

    extend(nelem) {
        for(let i = 0; i < nelem; i++) {
            this._struct.push(undefined);
        }

        this._capacity = this._struct.length - 1;
    }

    is_full() {
        return this._rear === this._capacity + 1;
    }

    is_empty() {
        return this._rear === 1;
    }

    top() {
        const res = this._struct[1];
        return res;
    }

    length() {
        return this._rear - 1;
    }

    get structure() {
        return this._struct;
    }
}