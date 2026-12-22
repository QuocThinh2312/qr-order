export function getLocalStorage<T>(key: string, fallback: T): T {
  const data = localStorage.getItem(key);
  if (!data) {
    return fallback;
  }
  return JSON.parse(data) as T;
}

export function setLocalStorage<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

export function removeLocalStorage(key: string): void {
  localStorage.removeItem(key);
}
