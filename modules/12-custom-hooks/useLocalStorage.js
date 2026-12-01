import { useEffect, useState } from 'react';

/**
 * Task A: like useState, but persisted to localStorage[key] as JSON.
 * Supports updater functions. Falls back to initialValue on missing/invalid JSON.
 */
export function useLocalStorage(key, initialValue) {
  return [initialValue, () => {}];
}

void useEffect, void useState; // delete once used
