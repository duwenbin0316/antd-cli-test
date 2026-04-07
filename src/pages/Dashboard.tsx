import {
  ArrowUpOutlined,
  ArrowDownOutlined,
  UserOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
  EyeOutlined,
} from '@ant-design/icons'
import { Card, Col, Row, Statistic, Table, Tag, Typography, Progress, List, Avatar } from 'antd'
import type { TableColumnsType } from 'antd'

const { Title, Text } = Typography

interface OrderRow {
  key: string
  order: string
  customer: string
  amount: number
  status: '已完成' | '处理中' | '已取消'
  date: string
}

const orderColumns: TableColumnsType<OrderRow> = [
  { title: '订单号', dataIndex: 'order', key: 'order' },
  { title: '客户', dataIndex: 'customer', key: 'customer' },
  {
    title: '金额',
    dataIndex: 'amount',
    key: 'amount',
    render: (v: number) => `¥${v.toLocaleString()}`,
  },
  {
    title: '状态',
    dataIndex: 'status',
    key: 'status',
    render: (s: string) => {
      const color = s === '已完成' ? 'success' : s === '处理中' ? 'processing' : 'error'
      return <Tag color={color}>{s}</Tag>
    },
  },
  { title: '日期', dataIndex: 'date', key: 'date' },
]

const orderData: OrderRow[] = [
  { key: '1', order: '#ORD-2401', customer: '张三', amount: 1280, status: '已完成', date: '2024-04-01' },
  { key: '2', order: '#ORD-2402', customer: '李四', amount: 3560, status: '处理中', date: '2024-04-02' },
  { key: '3', order: '#ORD-2403', customer: '王五', amount: 890,  status: '已取消', date: '2024-04-03' },
  { key: '4', order: '#ORD-2404', customer: '赵六', amount: 5200, status: '已完成', date: '2024-04-04' },
  { key: '5', order: '#ORD-2405', customer: '钱七', amount: 760,  status: '处理中', date: '2024-04-05' },
]

const activities = [
  { avatar: 'Z', color: '#1677ff', text: '张三 提交了新订单 #ORD-2405', time: '2 分钟前' },
  { avatar: 'L', color: '#52c41a', text: '李四 完成了实名认证', time: '15 分钟前' },
  { avatar: 'W', color: '#faad14', text: '王五 修改了账户信息', time: '1 小时前' },
  { avatar: 'A', color: '#ff4d4f', text: '系统完成了每日数据备份', time: '3 小时前' },
]

export default function Dashboard() {
  return (
    <div>
      <Title level={4} style={{ marginBottom: 24 }}>仪表盘</Title>

      {/* 统计卡片 */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} xl={6}>
          <Card>
            <Statistic
              title="总用户数"
              value={12483}
              prefix={<UserOutlined />}
              suffix={<Text type="secondary" style={{ fontSize: 12 }}>人</Text>}
              valueStyle={{ color: '#1677ff' }}
            />
            <div style={{ marginTop: 8 }}>
              <Text type="success"><ArrowUpOutlined /> 12.5%</Text>
              <Text type="secondary" style={{ marginLeft: 8 }}>较上月</Text>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <Card>
            <Statistic
              title="本月订单"
              value={3862}
              prefix={<ShoppingCartOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
            <div style={{ marginTop: 8 }}>
              <Text type="success"><ArrowUpOutlined /> 8.2%</Text>
              <Text type="secondary" style={{ marginLeft: 8 }}>较上月</Text>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <Card>
            <Statistic
              title="本月营收"
              value={286450}
              prefix={<DollarOutlined />}
              precision={2}
              valueStyle={{ color: '#faad14' }}
            />
            <div style={{ marginTop: 8 }}>
              <Text type="danger"><ArrowDownOutlined /> 3.1%</Text>
              <Text type="secondary" style={{ marginLeft: 8 }}>较上月</Text>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <Card>
            <Statistic
              title="今日访问"
              value={5923}
              prefix={<EyeOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
            <div style={{ marginTop: 8 }}>
              <Text type="success"><ArrowUpOutlined /> 21.3%</Text>
              <Text type="secondary" style={{ marginLeft: 8 }}>较昨日</Text>
            </div>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        {/* 近期订单 */}
        <Col xs={24} xl={15}>
          <Card title="近期订单" extra={<a>查看全部</a>}>
            <Table
              columns={orderColumns}
              dataSource={orderData}
              pagination={false}
              size="small"
            />
          </Card>
        </Col>

        {/* 右侧面板 */}
        <Col xs={24} xl={9}>
          <Row gutter={[0, 16]}>
            {/* 销售进度 */}
            <Col span={24}>
              <Card title="月度销售目标">
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <Text>华东区</Text><Text strong>86%</Text>
                  </div>
                  <Progress percent={86} strokeColor="#1677ff" />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <Text>华南区</Text><Text strong>64%</Text>
                  </div>
                  <Progress percent={64} strokeColor="#52c41a" />
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <Text>华北区</Text><Text strong>42%</Text>
                  </div>
                  <Progress percent={42} strokeColor="#faad14" />
                </div>
              </Card>
            </Col>

            {/* 最近动态 */}
            <Col span={24}>
              <Card title="最近动态">
                <List
                  size="small"
                  dataSource={activities}
                  renderItem={(item) => (
                    <List.Item style={{ padding: '8px 0' }}>
                      <List.Item.Meta
                        avatar={
                          <Avatar style={{ backgroundColor: item.color, flexShrink: 0 }}>
                            {item.avatar}
                          </Avatar>
                        }
                        title={<Text style={{ fontSize: 13 }}>{item.text}</Text>}
                        description={<Text type="secondary" style={{ fontSize: 12 }}>{item.time}</Text>}
                      />
                    </List.Item>
                  )}
                />
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>
    </div>
  )
}
