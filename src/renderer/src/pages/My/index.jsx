import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import layout from '../../styles/layout/index.module.scss'
import styles from './index.module.scss'

export default function My() {
  const [info, setInfo] = useState(null)

  useEffect(() => {
    window.electronAPI.getAppInfo().then(val => setInfo(val))
  }, [])

  return (
    <div className={layout.page}>
      <nav>
        <Link to="/">← 返回首页</Link>
      </nav>
      <h1>我的</h1>
      {info ? (
        <dl className={styles.info}>
          <dt>应用名称</dt>
          <dd>{info.name}</dd>
          <dt>版本</dt>
          <dd>{info.version}</dd>
          <dt>平台</dt>
          <dd>{info.platform}</dd>
          <dt>打包状态</dt>
          <dd>{info.packaged ? '已打包' : '开发模式'}</dd>
          <dt>用户数据目录</dt>
          <dd>{info.userData}</dd>
        </dl>
      ) : (
        <p>加载中…</p>
      )}
    </div>
  )
}
