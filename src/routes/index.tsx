import { createFileRoute } from '@tanstack/react-router'

import { WeddingLanding } from '#/components/WeddingLanding'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return <WeddingLanding />
}
