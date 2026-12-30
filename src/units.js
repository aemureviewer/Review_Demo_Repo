export function milesToFeet(miles) {
  return Math.round(miles * 5280);
}

export function fahrenheitToCelsius(degrees) {
  return Math.round(((degrees - 32) * 5) / 9 * 10) / 10;
}
