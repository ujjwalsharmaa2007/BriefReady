import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Verifies that a source_phrase actually exists in the original text.
 * Returns true if found (case-insensitive), false otherwise.
 */
export function verifySourcePhrase(originalText: string, sourcePhrase: string): boolean {
  if (!sourcePhrase || sourcePhrase.trim() === '') return false;
  return originalText.toLowerCase().includes(sourcePhrase.toLowerCase());
}

/**
 * Find the character offset of a source phrase in the original text.
 */
export function findPhraseOffset(
  originalText: string,
  sourcePhrase: string
): { start: number; end: number } | null {
  const lower = originalText.toLowerCase();
  const phraseLower = sourcePhrase.toLowerCase();
  const index = lower.indexOf(phraseLower);
  if (index === -1) return null;
  return { start: index, end: index + sourcePhrase.length };
}

export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength) + '…';
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function generateId(prefix = 'id'): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}
