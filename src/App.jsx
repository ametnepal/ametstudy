import { Outlet, Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import NavBar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import OperatingCountries from './pages/OperatingCountries'
import VisaMigration from './pages/VisaMigration'
import Events from './pages/Events'
import BookMeeting from './pages/BookMeeting'
import Apply from './pages/Apply'
import StudyAbroad from './pages/StudyAbroad/StudyAbroad'
import NotFound from './pages/NotFound'
import TermsAndConditions from './pages/TermsAndConditions'
import Policy from './pages/Policy'
import SitemapPage from './pages/Sitemap'
import Contact from './pages/Contact'
import Australia from './pages/StudyAbroad/Australia'
import NewZealand from './pages/StudyAbroad/NewZealand'

const Layout = () => {
  return(
    <>
      <NavBar />
      <ScrollToTop />
      <Outlet />
      <Footer />
    </>
  )
}

function App() {

  return (
    <Routes>
      <Route path='/' element={<Layout />}>
        <Route index element={<Home />} />
        <Route path='contact' element={<Contact />} />
        <Route path='about' element={<About />} />
        <Route path='services' element={<Services />} />
        <Route path='operating-countries' element={<OperatingCountries />} />
        <Route path='visa-migration' element={<VisaMigration />} />  
        <Route path='events' element={<Events />} />
        <Route path='book-meeting' element={<BookMeeting />} />
        <Route path='apply' element={<Apply />} />
        <Route path='terms-conditions' element={<TermsAndConditions />} />
        <Route path='privacy-policy' element={<Policy />} />
        <Route path='sitemap' element={<SitemapPage />} />
      </Route>
      <Route path='/study-abroad' element={<Layout />} >
        <Route path='' element={<StudyAbroad />} />
        <Route path='australia' element={<Australia />} />
        <Route path='new-zealand' element={<NewZealand />} />
      </Route>
      <Route path='*' element={<NotFound />} />
    </Routes>
  )
}

export const allRoutes = [
  '/',
  '/about',
  '/study-abroad',
  '/study-abroad/australia',
  '/study-abroad/new-zealand',
  '/services',
  '/operating-countries',
  '/visa-migration',
  '/events',
  '/book-meeting',
  '/apply',
  '/terms-&-conditions',
  '/privacy-policy',
  '/contact',
  '/sitemap',
  '/sitemap.xml'
];

export default App
