const STORAGE_KEY = 'wedding-drawn-numbers';

export function getDrawnNumbers(): number[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

export function addDrawnNumber(num: number): void {
  try {
    const current = getDrawnNumbers();
    if (!current.includes(num)) {
      current.push(num);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
    }
  } catch (error) {
    console.error('Error adding drawn number:', error);
  }
}

export function clearDrawnNumbers(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing drawn numbers:', error);
  }
}
