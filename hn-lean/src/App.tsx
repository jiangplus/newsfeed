import { Outlet, NavLink, useNavigate } from 'react-router-dom'

function App() {
  // Root layout only; routes render via <Outlet />

  return (
    <div className="min-h-full flex flex-col">
      <Header />
      <main className="container mx-auto max-w-4xl px-4 py-6 flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

function Header() {
  return (
    <header className="border-b border-gray-200/60 dark:border-gray-800/80 bg-white/70 dark:bg-gray-950/70 backdrop-blur sticky top-0 z-10">
      <div className="container mx-auto max-w-4xl px-4 py-3 flex items-center gap-4">
        <a href="/" className="inline-flex items-center gap-2">
          <span className="h-7 w-7 grid place-items-center rounded bg-orange-500 text-white font-bold">Y</span>
          <span className="text-lg font-semibold">HN Lean</span>
        </a>
        <nav className="ml-auto text-sm flex items-center gap-3">
          <NavLink className={navClass} to="/">Top</NavLink>
          <NavLink className={navClass} to="/new">New</NavLink>
          <NavLink className={navClass} to="/show">Show</NavLink>
          <NavLink className={navClass} to="/ask">Ask</NavLink>
          <NavLink className={navClass} to="/jobs">Jobs</NavLink>
        </nav>
        <SearchBox />
        <ThemeToggle />
      </div>
    </header>
  )
}

function navClass({ isActive }: { isActive: boolean }) {
  return (
    (isActive
      ? 'text-orange-600 dark:text-orange-400'
      : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white') +
    ' px-2 py-1 rounded-md transition-colors'
  )
}

function ThemeToggle() {
  // Simple prefers-color-scheme toggle using data-theme on html
  function toggleTheme() {
    const root = document.documentElement
    const isDark = root.classList.toggle('dark')
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }

  return (
    <button
      aria-label="Toggle theme"
      className="ml-2 rounded-md border border-gray-300 dark:border-gray-700 px-2 py-1 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
      onClick={toggleTheme}
    >
      ◐
    </button>
  )
}

function SearchBox() {
  const navigate = useNavigate()
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const input = form.elements.namedItem('q') as HTMLInputElement
    const q = input.value.trim()
    if (!q) return
    navigate(`/search?q=${encodeURIComponent(q)}`)
  }
  return (
    <form onSubmit={onSubmit} className="hidden sm:flex items-center gap-2">
      <input
        type="search"
        name="q"
        placeholder="Search"
        className="w-40 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-1 text-sm"
      />
    </form>
  )
}

function Footer() {
  return (
    <footer className="border-t border-gray-200/60 dark:border-gray-800/80 py-6 text-center text-sm text-gray-500">
      <p>
        Built with React + Vite. Data by{' '}
        <a className="underline decoration-dotted" href="https://hn.algolia.com/api">HN Algolia API</a>.
      </p>
    </footer>
  )
}

export default App
