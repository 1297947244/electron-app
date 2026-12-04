import { useState } from 'react'
import { Link } from 'react-router-dom'
import layout from '../../styles/layout/index.module.scss'
import styles from './index.module.scss'

const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六']

export default function Calendar() {
  const today = new Date()
  const [current, setCurrent] = useState(new Date(today.getFullYear(), today.getMonth(), 1))

  const year = current.getFullYear()
  const month = current.getMonth()
  const firstWeekday = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cells = [
    ...Array(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]

  const isToday = (day) =>
    day !== null &&
    today.getFullYear() === year &&
    today.getMonth() === month &&
    today.getDate() === day

  return (
    <div className={layout.page}>
      <nav>
        <Link to="/">← 返回首页</Link>
      </nav>
      <div className={styles.header}>
        <button onClick={() => setCurrent(new Date(year, month - 1, 1))}>上个月</button>
        <h2>{year} 年 {month + 1} 月</h2>
        <button onClick={() => setCurrent(new Date(year, month + 1, 1))}>下个月</button>
      </div>
      <div className={styles.grid}>
        {WEEKDAYS.map((name) => (
          <div key={name} className={styles.weekday}>{name}</div>
        ))}
        {cells.map((day, index) => (
          <div key={index} className={isToday(day) ? `${styles.day} ${styles.today}` : styles.day}>
            {day ?? ''}
          </div>
        ))}
      </div>
    </div>
  )
}
