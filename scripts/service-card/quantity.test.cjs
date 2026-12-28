const test = require('node:test');
const assert = require('node:assert/strict');
const {volumeQuote, socialBreakdown} = require('./quantity.js');

// Synthetic amounts only. The real prices stay in the private card.
const tiers = [{count:4, price:96}, {count:8, price:160}, {count:12, price:224}];

test('Social keeps all three packages and interpolates each intermediate total', () => {
  for (const tier of tiers) assert.equal(volumeQuote(tiers, tier.count), tier.price);
  for (let n = 4; n <= 12; n++) assert.equal(volumeQuote(tiers, n), 96 + 16 * (n - 4));
});

test('Above Pro the unit rate stays constant and only the monthly total is rounded', () => {
  for (let n = 13; n <= 24; n++) {
    const price = volumeQuote(tiers, n);
    assert.ok(Math.abs(price - n * 224 / 12) <= 0.5);
    assert.ok(price > volumeQuote(tiers, n - 1));
  }
  assert.equal(volumeQuote(tiers, 24), 2 * tiers[2].price);
});

test('Both campaign sliders derive Standard from Lite and Pro', () => {
  for (const end of [4, 6]) {
    const packages = [{count:2, price:50}, {count:end, price:90}];
    assert.equal(volumeQuote(packages, (2 + end) / 2), 70);
    assert.equal(volumeQuote(packages, 2), 50);
    assert.equal(volumeQuote(packages, end), 90);
  }
});

test('Post and reel counts match the publication count, stories are extra', () => {
  assert.deepEqual(socialBreakdown(4), {posts:3, reels:1, stories:4});
  assert.deepEqual(socialBreakdown(8), {posts:4, reels:4, stories:8});
  assert.deepEqual(socialBreakdown(12), {posts:6, reels:6, stories:12});
  for (let n = 4; n <= 24; n++) {
    const {posts, reels, stories} = socialBreakdown(n);
    assert.equal(posts + reels, n);
    assert.equal(stories, n);
    assert.ok(Number.isInteger(posts) && Number.isInteger(reels));
  }
});
