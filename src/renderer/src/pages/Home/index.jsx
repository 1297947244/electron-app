import { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import layout from '../../styles/layout/index.module.scss'
import styles from './index.module.scss'

export default function Home() {
  useEffect(() => {
    window.versions.ping().then((resp) => console.log(resp))
  }, [])

  return (
    <div className={layout.page}>
      <header className={styles.topBar}>
        <h1>Hello from Electron renderer!</h1>
        <nav>
          <NavLink to="/my">我的</NavLink>
          <NavLink to="/calendar">日历</NavLink>
        </nav>
      </header>
      <p>👋</p>
      <div>
        首页
        {/* 本应用正在使用 Chrome (v{versions.chrome()}), Node.js (v{versions.node()}), 和 Electron (v{versions.electron()}) */}
      </div>
    </div>
  )
}
