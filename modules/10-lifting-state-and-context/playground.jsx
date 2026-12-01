import TemperatureConverter from './TemperatureConverter.jsx';
import { ThemeProvider } from './ThemeContext.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import ThemedPanel from './ThemedPanel.jsx';

export default function Playground() {
  return (
    <>
      <TemperatureConverter />
      <hr />
      <ThemeProvider>
        <ThemedPanel>
          <p>Panel content</p>
          <ThemeToggle />
        </ThemedPanel>
      </ThemeProvider>
      <style>{`[data-theme="dark"] { background: #222; color: #eee; padding: 12px; } [data-theme="light"] { background: #fff; color: #111; padding: 12px; }`}</style>
    </>
  );
}
