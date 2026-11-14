import Header from './components/Header.jsx'
import WhyJoin from './components/WhyJoin.jsx'
import Committees from './components/Committees.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <WhyJoin />
        <Committees />
      </main>
      <Footer />
    </>
  )
}
