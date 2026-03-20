import { createRootRoute, Link, Outlet, useRouterState } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: Root,
})

function Root() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })

  function isActive(path: string) {
    if (path === '/') return pathname === '/'
    return pathname.startsWith(path)
  }

  return (
    <>
      <header className="nav">
        <div className="nav-inner">
          <Link to="/" className="nav-home">Victor Ambuyo</Link>
          <nav>
            <ul className="nav-links">
              <li><Link to="/blog" {...(isActive('/blog') ? { 'data-active': '' } : {})}>Blog</Link></li>
              <li><Link to="/projects" {...(isActive('/projects') ? { 'data-active': '' } : {})}>Projects</Link></li>
              <li><Link to="/about" {...(isActive('/about') ? { 'data-active': '' } : {})}>About</Link></li>
              <li><Link to="/contact" {...(isActive('/contact') ? { 'data-active': '' } : {})}>Contact</Link></li>
            </ul>
          </nav>
        </div>
      </header>
      <Outlet />
    </>
  )
}
