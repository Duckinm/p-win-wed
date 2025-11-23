export function getRandomNumber(max: number, excludeList: number[]): number | null {
  // Get all available numbers
  const available: number[] = [];
  for (let i = 1; i <= max; i++) {
    if (!excludeList.includes(i)) {
      available.push(i);
    }
  }

  // If no numbers available, return null
  if (available.length === 0) {
    return null;
  }

  // Pick a random number from available
  const randomIndex = Math.floor(Math.random() * available.length);
  return available[randomIndex];
}
