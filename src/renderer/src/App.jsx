import { lazy, Suspense } from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'

const Home = lazy(() => import('./pages/Home'))
const My = lazy(() => import('./pages/My'))
const Calendar = lazy(() => import('./pages/Calendar'))

// Electron 生产环境通过 file:// 加载页面，BrowserRouter 无法使用，所以用 HashRouter
export default function App() {
  return (
    <HashRouter>
      <Suspense fallback={<p>加载中…</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/my" element={<My />} />
          <Route path="/calendar" element={<Calendar />} />
        </Routes>
      </Suspense>
    </HashRouter>
  )
}
