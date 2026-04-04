import Header from './components/Header'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Education from './components/Education'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-outer">
      {/* Content card */}
      <div className="bg-content mx-auto max-w-content min-w-[320px] px-6 py-12 sm:px-16 sm:py-16 md:px-[120px] md:py-[90px]">
        <Header />
        <main>
          <Hero />
          <Experience />
          <Skills />
          <Education />
        </main>
        <Footer />
      </div>
    </div>
  )
}
