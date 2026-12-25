import { Outlet, Link, NavLink } from 'react-router-dom'
import { useAuth0 } from '@auth0/auth0-react'
import { Toaster } from 'sonner'
import { Button } from '@/components/ui/button'
import { ADMIN_SECTION_GROUPS } from '@/constants/admin-sections'
import { useAuthToken } from '@/hooks/useAuthToken'
import { cn } from '@/lib/utils'

export default function AdminLayout() {
  const { isAuthenticated, isLoading, loginWithRedirect, logout, user } = useAuth0()
  useAuthToken()

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4">
        <h1 className="font-display text-3xl font-bold">Admin - Connexion requise</h1>
        <Button onClick={() => loginWithRedirect({
          authorizationParams: {
            redirect_uri: `${window.location.origin}/admin`
          }
        })}>
          Se connecter
        </Button>
      </div>
    )
  }

  if (user?.email !== import.meta.env.VITE_ADMIN_EMAIL) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4">
        <h1 className="font-display text-3xl font-bold">Accès refusé</h1>
        <p className="text-muted-foreground">Vous n'avez pas les droits d'accès à l'administration.</p>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link to="/">Retour au site</Link>
          </Button>
          <Button variant="outline" onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}>
            Déconnexion
          </Button>
        </div>
      </div>
    )
  }

  const handleLogout = () => logout({ logoutParams: { returnTo: window.location.origin } })

  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[250px_minmax(0,1fr)]">
      <aside className="flex flex-col gap-4 bg-night px-4 py-4 text-white lg:sticky lg:top-0 lg:h-screen lg:gap-7 lg:overflow-y-auto lg:py-7">
        <Link to="/admin" className="px-3 font-display text-2xl font-bold">
          Administration
        </Link>
        <nav aria-label="Administration" className="flex gap-6 overflow-x-auto lg:flex-col">
          {ADMIN_SECTION_GROUPS.map(({ title, sections }) => (
            <div key={title} className="shrink-0">
              <p className="px-3 pb-1 text-sm text-foam">{title}</p>
              <div className="flex lg:flex-col">
                {sections.map(({ to, label, icon: Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    className={({ isActive }) =>
                      cn(
                        'flex min-h-11 items-center gap-3 whitespace-nowrap rounded-md px-3 font-medium focus-visible:outline-sun',
                        isActive ? 'bg-sun text-night' : 'hover:bg-lagoon'
                      )
                    }
                  >
                    <Icon className="size-4.5 shrink-0" />
                    {label}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 px-3 lg:mt-auto lg:flex-col lg:items-start">
          <Link to="/" className="py-2 underline-offset-4 hover:underline">
            Voir le site
          </Link>
          <button type="button" onClick={handleLogout} className="py-2 underline-offset-4 hover:underline">
            Déconnexion
          </button>
        </div>
      </aside>
      <main className="w-full max-w-6xl px-5 py-7 lg:px-12 lg:py-10">
        <Outlet />
      </main>
      <Toaster position="bottom-right" richColors />
    </div>
  )
}
