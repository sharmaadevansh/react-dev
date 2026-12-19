const Header = ({ darkMode, onToggleTheme }) => {
  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-6">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            Devansh Sharma
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            React mini-projects &amp; INT252 coursework
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          className="rounded-md border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
        >
          {darkMode ? 'Light' : 'Dark'}
        </button>
      </div>
    </header>
  )
}

export default Header
