import { HashRouter, Route, Routes } from 'react-router-dom'

import About from './pages/About'
import Home from './pages/Home'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </HashRouter>
  )
}

export default App