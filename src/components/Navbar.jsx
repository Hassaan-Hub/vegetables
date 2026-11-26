import { useEffect, useState } from "react";
import "./Navbar.css";

const categories = ["All", "Leafy", "Root", "Fruit Vegetables"];
const themeStorageKey = "veggitables-theme";

// Reads the saved theme, falling back to light mode.
function getInitialTheme() {
  const savedTheme = localStorage.getItem(themeStorageKey);
  return savedTheme === "dark" ? "dark" : "light";
}

// Renders the shop logo, category controls, and theme toggle.
function Navbar({ activeCategory = "All", onCategoryChange }) {
  const [theme, setTheme] = useState(getInitialTheme);

  // Keeps the document theme attribute in sync with the selected theme.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Changes and saves the selected theme.
  function handleThemeToggle() {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem(themeStorageKey, nextTheme);
  }

  // Sends the selected category to the page that filters products.
  function handleCategoryChange(event) {
    onCategoryChange?.(event.currentTarget.dataset.category);
  }

  return (
    <header className="navbar">
      <a className="navbar__logo" href="/" aria-label="veggitables home">
        veggitables
      </a>

      <nav className="navbar__categories" aria-label="Vegetable categories">
        {categories.map((category) => (
          <button
            className={`navbar__category${activeCategory === category ? " is-active" : ""}`}
            type="button"
            key={category}
            data-category={category}
            aria-pressed={activeCategory === category}
            onClick={handleCategoryChange}
          >
            {category}
          </button>
        ))}
      </nav>

      <button
        className="navbar__theme"
        type="button"
        onClick={handleThemeToggle}
        aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
        aria-pressed={theme === "dark"}
      >
        {theme === "light" ? "Dark mode" : "Light mode"}
      </button>
    </header>
  );
}

export default Navbar;
