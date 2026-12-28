// The private export supplies the prices at the original package sizes.
// Keep integer PLN in the existing receipt. Round only once, on the full amount.
function volumeQuote(tiers, count) {
  const pro = tiers.at(-1);
  const upper = tiers.findIndex(tier => count <= tier.count);
  if (upper < 0) return Math.round(count * pro.price / pro.count);
  if (upper === 0) return tiers[0].price;
  const low = tiers[upper - 1], high = tiers[upper];
  return Math.round(low.price + (high.price - low.price) * (count - low.count) / (high.count - low.count));
}

function socialBreakdown(n) {
  const reels = n < 8 ? Math.round(1 + (n - 4) * 3 / 4) : Math.floor(n / 2);
  return {posts: n - reels, reels, stories: n};
}

if (typeof module !== 'undefined') module.exports = {volumeQuote, socialBreakdown};
