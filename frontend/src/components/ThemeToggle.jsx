import { useTheme } from '../context/ThemeContext'

export default function ThemeToggle() {
  const { dark, setDark } = useTheme()

  return (
    <button
      onClick={() => setDark(v => !v)}
      role="switch"
      aria-checked={dark}
      title={dark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className={`
        relative inline-flex h-7 w-14 items-center rounded-full
        transition-colors duration-300
        ${dark ? 'bg-indigo-500 hover:bg-indigo-600' : 'bg-gray-300 hover:bg-gray-400'}
        focus:outline-none focus:ring-2 focus:ring-indigo-400
      `}
    >
      <span
        className={`
          inline-flex h-6 w-6 transform items-center justify-center
          rounded-full bg-white shadow-md transition-transform duration-300
          ${dark ? 'translate-x-7' : 'translate-x-1'}
        `}
      >
        <span className="text-sm">
          {dark ? '🌙' : '☀️'}
        </span>
      </span>
    </button>
  )
}
