let activeCardId: string | null = null;

export function getActiveCardId(): string | null {
  return activeCardId;
}

export function setActiveCardId(id: string | null): void {
  activeCardId = id;
}

export function isLocked(): boolean {
  return activeCardId !== null;
}
