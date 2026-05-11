function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <button className="button" type="button" onClick={() => setDarkMode((value) => !value)} style={{ width: 'auto', padding: '0.75rem 1rem' }}>
      {darkMode ? 'Light mode' : 'Dark mode'}
    </button>
  );
}

export default ThemeToggle;
