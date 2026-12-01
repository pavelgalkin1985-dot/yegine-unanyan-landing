const { performance } = require('perf_hooks');

const assetUrl = (path) => `/base${path}`;

const documentCards = Array.from({ length: 1000000 }, (_, i) => ({
    image: `/img${i}.jpg`,
}));

function before() {
    let result = 0;
    for (let i = 0; i < documentCards.length; i++) {
        const item = documentCards[i];
        const href = assetUrl(item.image);
        const src = assetUrl(item.image);
        if (href === src) result++;
    }
    return result;
}

function after() {
    let result = 0;
    for (let i = 0; i < documentCards.length; i++) {
        const item = documentCards[i];
        const imageUrl = assetUrl(item.image);
        const href = imageUrl;
        const src = imageUrl;
        if (href === src) result++;
    }
    return result;
}

const start1 = performance.now();
before();
const end1 = performance.now();
console.log(`Before: ${(end1 - start1).toFixed(2)}ms`);

const start2 = performance.now();
after();
const end2 = performance.now();
console.log(`After: ${(end2 - start2).toFixed(2)}ms`);

// Let's run a few times to warm up JIT
for(let i=0; i<5; i++) {
  before();
  after();
}

console.log("--- Warmed up ---");
const start3 = performance.now();
before();
const end3 = performance.now();
console.log(`Before: ${(end3 - start3).toFixed(2)}ms`);

const start4 = performance.now();
after();
const end4 = performance.now();
console.log(`After: ${(end4 - start4).toFixed(2)}ms`);
