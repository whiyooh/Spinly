import { useEffect, useState } from 'react'
import Landing from './pages/Landing'
import Check from './pages/Check'

// Tiny router: "/" = landing, "/check" = SPIN Creative Check
function usePath() {
  const [path, setPath] = useState(window.location.pathname)
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  return path
}

export function navigate(to: string) {
  window.history.pushState({}, '', to)
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo(0, 0)
}

export default function App() {
  const path = usePath()
  if (path.startsWith('/check')) return <Check />
  return <Landing />
}
