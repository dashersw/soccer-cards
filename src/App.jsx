import { Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import Home from './pages/Home'
import PackStore from './pages/PackStore'
import Collection from './pages/Collection'
import SquadBuilder from './pages/SquadBuilder'
import Match from './pages/Match'
import Market from './pages/Market'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/packs" element={<PackStore />} />
            <Route path="/collection" element={<Collection />} />
            <Route path="/squad" element={<SquadBuilder />} />
            <Route path="/match" element={<Match />} />
            <Route path="/market" element={<Market />} />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  )
}

export default App
