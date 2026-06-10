import { Outlet, createRootRoute } from '@tanstack/react-router'

import '../styles/fonts.css'
import '../styles.css'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <>
      <Outlet />
    </>
  )
}
