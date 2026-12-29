import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Aurelia Academy | Harare, Zimbabwe — Where Potential Becomes Possibility',
  '/about': 'About Us | Aurelia Academy — Heritage, Philosophy & Leadership',
  '/academics': 'Academics | Aurelia Academy — ECD, Primary & Secondary Programmes',
  '/admissions': 'Admissions | Aurelia Academy — Begin Your Family’s Journey',
  '/campus-life': 'Campus Life | Aurelia Academy — Sports, Arts, Culture & Wellbeing',
  '/news': 'News & Events | Aurelia Academy — Stories from Our Harare Campus',
  '/contact': 'Contact Us | Aurelia Academy — Borrowdale, Harare',
}

export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const title =
      ROUTE_TITLES[pathname] ??
      (pathname.startsWith('/news/')
        ? 'Journal & News | Aurelia Academy'
        : 'Aurelia Academy | Harare, Zimbabwe')
    document.title = title

    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])

  return null
}
