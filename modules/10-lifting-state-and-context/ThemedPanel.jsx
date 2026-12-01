import { useTheme } from './ThemeContext.jsx';

/** <div data-theme={theme}>{children}</div> */
export default function ThemedPanel({ children }) {
  return <div>{children}</div>;
}

void useTheme; // delete once used
