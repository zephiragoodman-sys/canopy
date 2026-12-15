const mem = {}; globalThis.localStorage = { getItem: k => mem[k] ?? null, setItem: (k, v) => mem[k] = v };
require('../js/store.js'); const S = globalThis.Store; S.load();
const assert = require('assert');
const cases = [
 ['water', {type:'habit',id:'water',mode:'add',value:1}],
 ['I drank two glasses of water', {type:'habit',id:'water',mode:'add',value:2}],
 ['steps 6500', {type:'habit',id:'steps',mode:'set',value:6500}],
 ['steps +1000', {type:'habit',id:'steps',mode:'add',value:1000}],
 ['walked 7,200 steps', {type:'habit',id:'steps',mode:'set',value:7200}],
 ['8k steps', {type:'habit',id:'steps',mode:'set',value:8000}],
 ['exercise 20', {type:'habit',id:'exercise',mode:'add',value:20}],
 ['worked out for 1 hour', {type:'habit',id:'exercise',mode:'add',value:60}],
 ['vitamins', {type:'habit',id:'vitamins',mode:'set',value:1}],
 ['undo water', {type:'habit',id:'water',mode:'add',value:-1}],
 ['brief me', {type:'brief'}],
 ['hello', {type:'unknown'}],
];
for (const [t, exp] of cases) assert.deepStrictEqual(S.parseCommand(t), exp, t);
// streaks
const today = new Date();
for (let i = 1; i <= 3; i++) S.setHabit('water', 8, S.dayKey(S.addDays(today, -i)));
assert.strictEqual(S.streak('water', today), 3);
S.setHabit('water', 8); assert.strictEqual(S.streak('water', today), 4);
S.setHabit('water', 7, S.dayKey(S.addDays(today, -2))); assert.strictEqual(S.streak('water', today), 2);
// goals
const g = { date: S.dayKey(S.addDays(today, 10)), created: S.dayKey(S.addDays(today, -10)) };
assert.strictEqual(S.daysLeft(g, today), 10); assert.strictEqual(S.ringLeft(g, today), 0.5);
console.log('all', cases.length + 5, 'checks passed');
