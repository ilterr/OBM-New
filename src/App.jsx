import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Homepage1 from './pages/Homepage1'
import Homepage2 from './pages/Homepage2'
import Homepage3 from './pages/Homepage3'
import Homepage4 from './pages/Homepage4'
import Homepage5 from './pages/Homepage5'
import Homepage6 from './pages/Homepage6'
import Homepage7 from './pages/Homepage7'
import Homepage8 from './pages/Homepage8'
import Homepage9 from './pages/Homepage9'
import Homepage10 from './pages/Homepage10'
import Homepage11 from './pages/Homepage11'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/1" element={<Homepage1 />} />
        <Route path="/2" element={<Homepage2 />} />
        <Route path="/3" element={<Homepage3 />} />
        <Route path="/4" element={<Homepage4 />} />
        <Route path="/5" element={<Homepage5 />} />
        <Route path="/6" element={<Homepage6 />} />
        <Route path="/7" element={<Homepage7 />} />
        <Route path="/8" element={<Homepage8 />} />
        <Route path="/9" element={<Homepage9 />} />
        <Route path="/10" element={<Homepage10 />} />
        <Route path="/11" element={<Homepage11 />} />
        <Route path="/" element={
          <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold mb-8">OBM Homepage Designs</h1>
              <div className="space-y-4">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(num => (
                  <Link
                    key={num}
                    to={`/${num}`}
                    className="block px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg transition"
                  >
                    Design {num}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        } />
      </Routes>
    </BrowserRouter>
  )
}

export default App
