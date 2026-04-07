import { useState } from 'react'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import AdminLayout from './layouts/AdminLayout'
import Dashboard from './pages/Dashboard'
import Users from './pages/Users'
import Settings from './pages/Settings'

type PageKey = 'dashboard' | 'users' | 'settings'

const pages: Record<PageKey, React.ReactNode> = {
  dashboard: <Dashboard />,
  users: <Users />,
  settings: <Settings />,
}

export default function App() {
  const [page, setPage] = useState<PageKey>('dashboard')

  return (
    <ConfigProvider locale={zhCN}>
      <AdminLayout page={page} onNavigate={setPage}>
        {pages[page]}
      </AdminLayout>
    </ConfigProvider>
  )
}
