import { HashRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import My from './pages/My'
import Calendar from './pages/Calendar'

// Electron 生产环境通过 file:// 加载页面，BrowserRouter 无法使用，所以用 HashRouter
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/my" element={<My />} />
        <Route path="/calendar" element={<Calendar />} />
      </Routes>
    </HashRouter>
  )
}
