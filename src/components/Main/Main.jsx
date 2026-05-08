import AboutUs from './section-1/Section1'
import Expertise from './section-2/Section2'
import Services from './section-3/Section3'
import Process from './section-4/Section4'
import Testimonials from './section-5/Section5'
import LatestBlogs from './section-6/Section6'
import Newsletter from './section-7/Section7'
import Hero from './Hero/Hero'

export default function Main() {
  return (
    <main className=' '>
        <Hero />
        <AboutUs />
        <Expertise />
        <Services />
        <Process />
        <Testimonials />
        <LatestBlogs />
        <Newsletter />
    </main>
  )
}
