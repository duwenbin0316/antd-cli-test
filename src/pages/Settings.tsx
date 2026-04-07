import { useState } from 'react'
import {
  Button,
  Card,
  Col,
  Divider,
  Flex,
  Form,
  Input,
  Row,
  Select,
  Switch,
  Typography,
  message,
  Tabs,
  Avatar,
  Upload,
} from 'antd'
import { UserOutlined, LockOutlined, BellOutlined, UploadOutlined } from '@ant-design/icons'

const { Title, Text } = Typography

export default function Settings() {
  const [messageApi, contextHolder] = message.useMessage()
  const [profileForm] = Form.useForm()
  const [passwordForm] = Form.useForm()
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    orderAlert: true,
    systemAlert: true,
    weeklyReport: false,
  })

  const handleProfileSave = () => {
    profileForm.validateFields().then(() => {
      messageApi.success('个人信息已保存')
    })
  }

  const handlePasswordSave = () => {
    passwordForm.validateFields().then((values) => {
      if (values.newPassword !== values.confirmPassword) {
        messageApi.error('两次密码输入不一致')
        return
      }
      messageApi.success('密码已更新')
      passwordForm.resetFields()
    })
  }

  const tabItems = [
    {
      key: 'profile',
      label: <span><UserOutlined /> 个人信息</span>,
      children: (
        <Row gutter={[24, 0]}>
          <Col xs={24} md={6} style={{ textAlign: 'center', marginBottom: 24 }}>
            <Avatar size={100} icon={<UserOutlined />} style={{ backgroundColor: '#1677ff' }} />
            <div style={{ marginTop: 12 }}>
              <Upload showUploadList={false}>
                <Button icon={<UploadOutlined />} size="small">更换头像</Button>
              </Upload>
            </div>
            <Text type="secondary" style={{ fontSize: 12, display: 'block', marginTop: 8 }}>
              支持 JPG/PNG，不超过 2MB
            </Text>
          </Col>
          <Col xs={24} md={18}>
            <Form
              form={profileForm}
              layout="vertical"
              initialValues={{
                name: 'Admin',
                email: 'admin@example.com',
                phone: '138****8888',
                language: 'zh-CN',
                timezone: 'Asia/Shanghai',
              }}
            >
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item name="name" label="姓名" rules={[{ required: true }]}>
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="email" label="邮箱" rules={[{ required: true, type: 'email' }]}>
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="phone" label="手机号">
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="language" label="界面语言">
                    <Select options={[
                      { value: 'zh-CN', label: '简体中文' },
                      { value: 'en-US', label: 'English' },
                    ]} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="timezone" label="时区">
                    <Select options={[
                      { value: 'Asia/Shanghai', label: '(UTC+8) 北京时间' },
                      { value: 'America/New_York', label: '(UTC-5) 纽约时间' },
                      { value: 'Europe/London', label: '(UTC+0) 伦敦时间' },
                    ]} />
                  </Form.Item>
                </Col>
              </Row>
              <Button type="primary" onClick={handleProfileSave}>保存修改</Button>
            </Form>
          </Col>
        </Row>
      ),
    },
    {
      key: 'password',
      label: <span><LockOutlined /> 修改密码</span>,
      children: (
        <Row justify="center">
          <Col xs={24} md={12}>
            <Form form={passwordForm} layout="vertical">
              <Form.Item
                name="oldPassword"
                label="当前密码"
                rules={[{ required: true, message: '请输入当前密码' }]}
              >
                <Input.Password />
              </Form.Item>
              <Form.Item
                name="newPassword"
                label="新密码"
                rules={[
                  { required: true, message: '请输入新密码' },
                  { min: 8, message: '密码至少 8 位' },
                ]}
              >
                <Input.Password />
              </Form.Item>
              <Form.Item
                name="confirmPassword"
                label="确认新密码"
                rules={[{ required: true, message: '请再次输入新密码' }]}
              >
                <Input.Password />
              </Form.Item>
              <Button type="primary" onClick={handlePasswordSave}>更新密码</Button>
            </Form>
          </Col>
        </Row>
      ),
    },
    {
      key: 'notifications',
      label: <span><BellOutlined /> 通知设置</span>,
      children: (
        <div style={{ maxWidth: 520 }}>
          <Title level={5}>接收渠道</Title>
          <Flex vertical style={{ width: '100%' }}>
            {[
              { key: 'email', label: '邮件通知', desc: '通过邮件接收系统通知' },
              { key: 'sms',   label: '短信通知', desc: '通过短信接收重要提醒' },
            ].map((item) => (
              <div key={item.key}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0' }}>
                  <div>
                    <Text strong>{item.label}</Text>
                    <div><Text type="secondary" style={{ fontSize: 12 }}>{item.desc}</Text></div>
                  </div>
                  <Switch
                    checked={notifications[item.key as keyof typeof notifications]}
                    onChange={(v) => setNotifications((n) => ({ ...n, [item.key]: v }))}
                  />
                </div>
                <Divider style={{ margin: 0 }} />
              </div>
            ))}
          </Flex>

          <Title level={5} style={{ marginTop: 24 }}>通知类型</Title>
          <Flex vertical style={{ width: '100%' }}>
            {[
              { key: 'orderAlert',   label: '订单提醒',   desc: '新订单、订单状态变更提醒' },
              { key: 'systemAlert',  label: '系统告警',   desc: '系统异常、安全事件提醒' },
              { key: 'weeklyReport', label: '周报推送',   desc: '每周一发送数据周报' },
            ].map((item) => (
              <div key={item.key}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0' }}>
                  <div>
                    <Text strong>{item.label}</Text>
                    <div><Text type="secondary" style={{ fontSize: 12 }}>{item.desc}</Text></div>
                  </div>
                  <Switch
                    checked={notifications[item.key as keyof typeof notifications]}
                    onChange={(v) => setNotifications((n) => ({ ...n, [item.key]: v }))}
                  />
                </div>
                <Divider style={{ margin: 0 }} />
              </div>
            ))}
          </Flex>
        </div>
      ),
    },
  ]

  return (
    <div>
      {contextHolder}
      <Title level={4} style={{ marginBottom: 24 }}>系统设置</Title>
      <Card>
        <Tabs items={tabItems} />
      </Card>
    </div>
  )
}
