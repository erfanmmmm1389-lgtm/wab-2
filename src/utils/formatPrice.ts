/**
 * Converts English digits to Persian digits
 */
export function toPersianDigits(n: number | string): string {
  if (n === null || n === undefined) return '';
  const str = n.toString();
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return str.replace(/\d/g, (d) => persianDigits[parseInt(d, 10)]);
}

/**
 * Formats a number into Persian currency with separators (e.g., ۲,۴۵۰,۰۰۰ تومان)
 */
export function formatPrice(price: number, includeCurrency = true): string {
  if (isNaN(price)) return '۰';
  const formatted = price.toLocaleString('en-US');
  const persianFormatted = toPersianDigits(formatted);
  return includeCurrency ? `${persianFormatted} تومان` : persianFormatted;
}

/**
 * Calculates price for a specific volume based on a reference 100ml price
 */
export function calculateVolumePrice(basePrice: number, baseVolume: number, targetVolume: number): number {
  if (baseVolume === targetVolume) return basePrice;
  // Non-linear realistic fragrance pricing curve
  const volumeRatios: Record<number, number> = {
    30: 0.48,
    50: 0.68,
    75: 0.85,
    100: 1.0,
  };

  const ratio = volumeRatios[targetVolume] || (targetVolume / baseVolume);
  const base100 = baseVolume === 100 ? basePrice : basePrice / (volumeRatios[baseVolume] || 1);
  const calculated = Math.round((base100 * ratio) / 10000) * 10000;
  return calculated;
}
