// This component renders an inline blocking script that runs before the first
// paint. It reads the saved theme preference from localStorage and applies the
// correct class to the <html> element immediately, eliminating the dark mode
// flicker that occurs when React hydrates after the initial render.
// It must be rendered inside <head> in layout.tsx.

export function ThemeScript() {
  const script = `
    (function() {
      try {
        var saved = localStorage.getItem('morpho_theme');
        var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        if (saved === 'light') {
          document.documentElement.classList.add('lt');
        } else if (saved === 'dark') {
          document.documentElement.classList.remove('lt');
        } else {
          // 'system' or no preference saved — follow the device
          if (!prefersDark) {
            document.documentElement.classList.add('lt');
          }
        }
      } catch (e) {
        // localStorage may be blocked in private browsing — silently ignore
      }
    })();
  `;

  return (
    <script
      dangerouslySetInnerHTML={{ __html: script }}
      suppressHydrationWarning
    />
  );
}