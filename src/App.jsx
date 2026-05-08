import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header/header'
import Footer from './components/Footer/footer'
import Main from './components/Main/Main'
import Company from './components/Company/Company'
import TeamTemplate from "./components/Team-Template/TeamTemplate"
import Career from './components/Career/Career'
import Inner from './components/Inner/Inner'
import Blog from './components/Blog/Blog'
import Blog_Inner from './components/Blog-Inner/Blog_Inner'
import Contact from './components/Contact/Contact'
import PrivacyPolicy from './components/PrivacyPolicy/PrivacyPolicy'

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/company" element={<Company />} />
        <Route path="/career" element={<Career />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/team/:id" element={<TeamTemplate />} />
        <Route path="/career-inner/:id" element={<Inner />} />
        <Route path="/bloginner" element={<Blog_Inner />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
