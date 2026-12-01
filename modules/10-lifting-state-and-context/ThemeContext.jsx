import { createContext, useContext, useState } from 'react';

/**
 * ThemeProvider: state `theme` ('light' default, or initialTheme prop); provides { theme, toggleTheme }.
 * useTheme(): returns the value, or throws Error('useTheme must be used inside <ThemeProvider>').
 */
export function ThemeProvider({ initialTheme = 'light', children }) {
  return children;
}

export function useTheme() {
  return { theme: 'light', toggleTheme() {} };
}

void createContext, void useContext, void useState; // delete once used
