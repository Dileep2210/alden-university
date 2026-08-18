import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import AmbientAcademia from './components/AmbientAcademia/AmbientAcademia'
import Marquee from './components/Marquee/Marquee'
import PageTransition from './components/PageTransition'
import { MARQUEE_ITEMS } from './data/mockData'

const Home = lazy(() => import('./pages/Home/Home'))
const Academics = lazy(() => import('./pages/Academics/Academics'))
const Admissions = lazy(() => import('./pages/Admissions/Admissions'))
const Apply = lazy(() => import('./pages/Apply/Apply'))
const CampusLife = lazy(() => import('./pages/CampusLife/CampusLife'))
const Faculty = lazy(() => import('./pages/Faculty/Faculty'))
const Events = lazy(() => import('./pages/Events/Events'))
const Contact = lazy(() => import('./pages/Contact/Contact'))
const NotFound = lazy(() => import('./pages/NotFound/NotFound'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

function RouteFallback() {
  return <div className="route-fallback" aria-hidden="true" />
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <AmbientAcademia />
      <Header />
      <PageTransition>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/academics" element={<Academics />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/apply" element={<Apply />} />
            <Route path="/campus-life" element={<CampusLife />} />
            <Route path="/faculty" element={<Faculty />} />
            <Route path="/events" element={<Events />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </PageTransition>
      <Marquee items={MARQUEE_ITEMS} />
      <Footer />
    </>
  )
}
