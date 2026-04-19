import { Link, useLocation } from 'react-router-dom'

export function Layout({ children }) {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <div className="relative w-full h-screen bg-background text-text overflow-hidden">
      {!isLanding && (
        <header className="absolute top-0 left-0 w-full px-8 py-5 z-50 bg-surface/90 backdrop-blur-md border-b border-gray-200 flex items-center justify-between">
          <Link to="/" className="text-lg font-bold tracking-wide text-text flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-primary text-white flex items-center justify-center text-xs">G</div>
            GridGuard
          </Link>
          <nav className="flex gap-8 text-sm font-medium text-muted">
            <Link to="/settings" className="hover:text-primary transition-colors">Settings</Link>
            <Link to="/alerts" className="hover:text-primary transition-colors">Alerts</Link>
            <Link to="/analytics" className="hover:text-primary transition-colors">Analytics</Link>
            <Link to="/map" className="hover:text-primary transition-colors">Map</Link>
            <Link to="/reports" className="hover:text-primary transition-colors">Reports</Link>
          </nav>
        </header>
      )}
      <main className="w-full h-full">
        {children}
      </main>
    </div>
  )
}
