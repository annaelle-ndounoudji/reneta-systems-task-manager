import { useEffect, useState } from 'react';

const THEMES = [
  { name: 'light', label: 'Light', emoji: '☀️' },
  { name: 'dark', label: 'Dark', emoji: '🌙' },
  { name: 'cupcake', label: 'Cupcake', emoji: '🧁' },
  { name: 'bumblebee', label: 'Bumblebee', emoji: '🐝' },
  { name: 'emerald', label: 'Emerald', emoji: '💚' },
  { name: 'corporate', label: 'Corporate', emoji: '💼' },
  { name: 'synthwave', label: 'Synthwave', emoji: '🌆' },
  { name: 'retro', label: 'Retro', emoji: '👾' },
  { name: 'cyberpunk', label: 'Cyberpunk', emoji: '🤖' },
  { name: 'valentine', label: 'Valentine', emoji: '💖' },
  { name: 'halloween', label: 'Halloween', emoji: '🎃' },
  { name: 'garden', label: 'Garden', emoji: '🌸' },
  { name: 'forest', label: 'Forest', emoji: '🌲' },
  { name: 'aqua', label: 'Aqua', emoji: '🌊' },
  { name: 'lofi', label: 'Lofi', emoji: '🎵' },
  { name: 'pastel', label: 'Pastel', emoji: '🎨' },
  { name: 'fantasy', label: 'Fantasy', emoji: '✨' },
  { name: 'wireframe', label: 'Wireframe', emoji: '📐' },
  { name: 'black', label: 'Black', emoji: '🖤' },
  { name: 'luxury', label: 'Luxury', emoji: '👑' },
  { name: 'dracula', label: 'Dracula', emoji: '🧛' },
  { name: 'cmyk', label: 'CMYK', emoji: '🖨️' },
  { name: 'autumn', label: 'Autumn', emoji: '🍂' },
  { name: 'business', label: 'Business', emoji: '💻' },
  { name: 'acid', label: 'Acid', emoji: '🧪' },
  { name: 'lemonade', label: 'Lemonade', emoji: '🍋' },
  { name: 'night', label: 'Night', emoji: '🌃' },
  { name: 'coffee', label: 'Coffee', emoji: '☕' },
  { name: 'winter', label: 'Winter', emoji: '❄️' },
  { name: 'dim', label: 'Dim', emoji: '🔅' },
  { name: 'nord', label: 'Nord', emoji: '🧊' },
  { name: 'sunset', label: 'Sunset', emoji: '🌅' }
];

function ThemeSelector({ currentTheme, onThemeChange }) {
  const [isOpen, setIsOpen] = useState(false);

  const currentThemeObj = THEMES.find(t => t.name === currentTheme) || THEMES[0];

  return (
    <div className="dropdown dropdown-end">
      <div
        tabIndex={0}
        role="button"
        className="btn btn-ghost gap-2"
        onClick={() => setIsOpen(!isOpen)}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.098 19.902a3.75 3.75 0 0 0 5.304 0l6.401-6.402M6.75 21A3.75 3.75 0 0 1 3 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 0 0 3.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008Z"
          />
        </svg>
        <span className="hidden sm:inline">
          {currentThemeObj.emoji} {currentThemeObj.label}
        </span>
      </div>
      {isOpen && (
        <ul
          tabIndex={0}
          className="dropdown-content z-[1] menu p-2 shadow-lg bg-base-100 rounded-box w-64 max-h-96 overflow-y-auto mt-2"
        >
          <li className="menu-title">
            <span>Choisir un thème</span>
          </li>
          {THEMES.map(theme => (
            <li key={theme.name}>
              <button
                onClick={() => {
                  onThemeChange(theme.name);
                  setIsOpen(false);
                }}
                className={currentTheme === theme.name ? 'active' : ''}
              >
                <span>{theme.emoji}</span>
                <span>{theme.label}</span>
                {currentTheme === theme.name && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-5 h-5 ml-auto"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ThemeSelector;
