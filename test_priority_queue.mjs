import { PriorityQueue } from './priority_queue.mjs';
import { is_same_array } from './util.mjs';

const compare = (a, b) => a >= b;
const pq = new PriorityQueue(4, compare);

pq.insert(10);
console.assert(is_same_array(pq.structure, [undefined, 10, undefined, undefined, undefined]));

pq.insert(20);
console.assert(is_same_array(pq.structure, [undefined, 20, 10, undefined, undefined]));

pq.insert(5);
console.assert(is_same_array(pq.structure, [undefined, 20, 10, 5, undefined]));

pq.insert(15.5);
console.assert(is_same_array(pq.structure, [undefined, 20, 15.5, 5, 10, undefined, undefined, undefined, undefined, undefined]));

let res = pq.delete();
console.assert(res === 20);
console.assert(is_same_array(pq.structure, [undefined, 15.5, 10, 5, undefined, undefined, undefined, undefined, undefined, undefined]));

pq.insert(18.0);
console.assert(is_same_array(pq.structure, [undefined, 18, 15.5, 5, 10, undefined, undefined, undefined, undefined, undefined]));

res = pq.delete();
console.assert(res === 18);
console.assert(is_same_array(pq.structure, [undefined, 15.5, 10, 5, undefined, undefined, undefined, undefined, undefined, undefined]));

pq.insert(12.5);
console.assert(is_same_array(pq.structure, [undefined, 15.5, 12.5, 5, 10, undefined, undefined, undefined, undefined, undefined]));

res = pq.delete();
console.assert(res === 15.5);
console.assert(is_same_array(pq.structure, [undefined, 12.5, 10, 5, undefined, undefined, undefined, undefined, undefined, undefined]));

res = pq.delete();
console.assert(res === 12.5);
console.assert(is_same_array(pq.structure, [undefined, 10, 5, undefined, undefined, undefined, undefined]));

res = pq.delete();
console.assert(res === 10);
console.assert(is_same_array(pq.structure, [undefined, 5, undefined, undefined, undefined]));

res = pq.delete();
console.assert(res === 5);
console.assert(is_same_array(pq.structure, [undefined, undefined, undefined]));

res = pq.delete();
console.assert(res === undefined);
console.assert(is_same_array(pq.structure, [undefined, undefined, undefined]));

console.log("assertion ended");