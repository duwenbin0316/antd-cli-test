import { useState } from 'react'
import {
  Avatar,
  Button,
  Input,
  Modal,
  Space,
  Table,
  Tag,
  Tooltip,
  Typography,
  Form,
  Select,
  message,
} from 'antd'
import {
  PlusOutlined,
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
  UserOutlined,
} from '@ant-design/icons'
import type { TableColumnsType } from 'antd'

const { Title } = Typography

interface User {
  key: string
  name: string
  email: string
  role: '管理员' | '编辑' | '访客'
  status: '正常' | '禁用'
  createdAt: string
}

const initData: User[] = [
  { key: '1', name: '张三',   email: 'zhangsan@example.com', role: '管理员', status: '正常', createdAt: '2024-01-10' },
  { key: '2', name: '李四',   email: 'lisi@example.com',     role: '编辑',   status: '正常', createdAt: '2024-01-15' },
  { key: '3', name: '王五',   email: 'wangwu@example.com',   role: '访客',   status: '禁用', createdAt: '2024-02-03' },
  { key: '4', name: '赵六',   email: 'zhaoliu@example.com',  role: '编辑',   status: '正常', createdAt: '2024-02-18' },
  { key: '5', name: '钱七',   email: 'qianqi@example.com',   role: '访客',   status: '正常', createdAt: '2024-03-05' },
  { key: '6', name: '孙八',   email: 'sunba@example.com',    role: '编辑',   status: '禁用', createdAt: '2024-03-22' },
]

const roleColor = { 管理员: 'red', 编辑: 'blue', 访客: 'default' } as const

export default function Users() {
  const [data, setData] = useState<User[]>(initData)
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [form] = Form.useForm()
  const [messageApi, contextHolder] = message.useMessage()

  const filtered = data.filter(
    (u) =>
      u.name.includes(search) ||
      u.email.includes(search)
  )

  const openAdd = () => {
    setEditingUser(null)
    form.resetFields()
    setModalOpen(true)
  }

  const openEdit = (user: User) => {
    setEditingUser(user)
    form.setFieldsValue(user)
    setModalOpen(true)
  }

  const handleDelete = (key: string) => {
    setData((prev) => prev.filter((u) => u.key !== key))
    messageApi.success('用户已删除')
  }

  const handleOk = () => {
    form.validateFields().then((values) => {
      if (editingUser) {
        setData((prev) =>
          prev.map((u) => (u.key === editingUser.key ? { ...u, ...values } : u))
        )
        messageApi.success('用户已更新')
      } else {
        const newUser: User = {
          key: Date.now().toString(),
          createdAt: new Date().toISOString().slice(0, 10),
          ...values,
        }
        setData((prev) => [newUser, ...prev])
        messageApi.success('用户已添加')
      }
      setModalOpen(false)
    })
  }

  const columns: TableColumnsType<User> = [
    {
      title: '用户',
      key: 'user',
      render: (_, r) => (
        <Space>
          <Avatar style={{ backgroundColor: '#1677ff' }} icon={<UserOutlined />} />
          <div>
            <div style={{ fontWeight: 500 }}>{r.name}</div>
            <div style={{ fontSize: 12, color: '#888' }}>{r.email}</div>
          </div>
        </Space>
      ),
    },
    {
      title: '角色',
      dataIndex: 'role',
      key: 'role',
      filters: [
        { text: '管理员', value: '管理员' },
        { text: '编辑', value: '编辑' },
        { text: '访客', value: '访客' },
      ],
      onFilter: (v, r) => r.role === v,
      render: (role: User['role']) => <Tag color={roleColor[role]}>{role}</Tag>,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      filters: [
        { text: '正常', value: '正常' },
        { text: '禁用', value: '禁用' },
      ],
      onFilter: (v, r) => r.status === v,
      render: (s: string) => (
        <Tag color={s === '正常' ? 'success' : 'default'}>{s}</Tag>
      ),
    },
    { title: '注册时间', dataIndex: 'createdAt', key: 'createdAt', sorter: (a, b) => a.createdAt.localeCompare(b.createdAt) },
    {
      title: '操作',
      key: 'action',
      render: (_, r) => (
        <Space>
          <Tooltip title="编辑">
            <Button type="text" icon={<EditOutlined />} onClick={() => openEdit(r)} />
          </Tooltip>
          <Tooltip title="删除">
            <Button
              type="text"
              danger
              icon={<DeleteOutlined />}
              onClick={() => {
                Modal.confirm({
                  title: '确认删除',
                  content: `确定要删除用户「${r.name}」吗？`,
                  okType: 'danger',
                  onOk: () => handleDelete(r.key),
                })
              }}
            />
          </Tooltip>
        </Space>
      ),
    },
  ]

  return (
    <div>
      {contextHolder}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Title level={4} style={{ margin: 0 }}>用户管理</Title>
        <Space>
          <Input
            placeholder="搜索用户名 / 邮箱"
            prefix={<SearchOutlined />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            allowClear
            style={{ width: 220 }}
          />
          <Button type="primary" icon={<PlusOutlined />} onClick={openAdd}>
            新增用户
          </Button>
        </Space>
      </div>

      <Table
        columns={columns}
        dataSource={filtered}
        rowKey="key"
        pagination={{ pageSize: 5, showTotal: (t) => `共 ${t} 条` }}
      />

      <Modal
        title={editingUser ? '编辑用户' : '新增用户'}
        open={modalOpen}
        onOk={handleOk}
        onCancel={() => setModalOpen(false)}
        okText="确认"
        cancelText="取消"
        destroyOnHidden
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item name="name" label="姓名" rules={[{ required: true, message: '请输入姓名' }]}>
            <Input placeholder="请输入姓名" />
          </Form.Item>
          <Form.Item
            name="email"
            label="邮箱"
            rules={[
              { required: true, message: '请输入邮箱' },
              { type: 'email', message: '请输入有效邮箱' },
            ]}
          >
            <Input placeholder="请输入邮箱" />
          </Form.Item>
          <Form.Item name="role" label="角色" rules={[{ required: true, message: '请选择角色' }]}>
            <Select options={[
              { value: '管理员', label: '管理员' },
              { value: '编辑', label: '编辑' },
              { value: '访客', label: '访客' },
            ]} />
          </Form.Item>
          <Form.Item name="status" label="状态" rules={[{ required: true, message: '请选择状态' }]}>
            <Select options={[
              { value: '正常', label: '正常' },
              { value: '禁用', label: '禁用' },
            ]} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
