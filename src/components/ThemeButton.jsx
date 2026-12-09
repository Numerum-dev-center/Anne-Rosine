import { useTheme } from "../context/ThemeContext";

function ThemeButton() {
  const { theme, changerTheme } = useTheme();

  return (
    <button onClick={changerTheme}>
      {theme === "light" ? "🌙 Mode sombre" : "☀️ Mode clair"}
    </button>
  );
}

export default ThemeButton;