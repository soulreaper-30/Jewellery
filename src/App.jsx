import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Categories from './components/Categories/Categories'
import ProductGrid from './components/Products/ProductGrid'
import Promo from './components/Promo/Promo'
import NewArrivals from './components/NewArrivals/NewArrivals'
import About from './components/About/About'
import Testimonials from './components/Testimonials/Testimonials'
import Newsletter from './components/Newsletter/Newsletter'
import Footer from './components/Footer/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <ProductGrid />
        <Promo />
        <NewArrivals />
        <About />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}

export default App
