// The assets are captures of the Arabic demo store, in two sizes for each device.
const phoneShots = new Set(['store', 'home-store', 'cart', 'driver', 'tracking', 'shopper-chat', 'shopper-voice']);
export const isPosPhone = name => phoneShots.has(name);

export function posScreenshotUrl(name, width) {
  const variant = width ? `-${width}` : '';
  return `/pos/demo/${name}${variant}.webp?v=y-mark`;
}
