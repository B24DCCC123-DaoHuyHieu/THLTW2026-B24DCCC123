import React, { useState } from "react";
import {
  Layout, Menu, Card, Row, Col, Select, Rate, Button, List, Tabs, Table,
  Alert, Form, Input, Progress, Statistic, Typography, Space, Popconfirm, 
  message, Tag, Avatar, Badge, ConfigProvider
} from "antd";
import { 
  PlusOutlined, EditOutlined, DeleteOutlined, EnvironmentOutlined, 
  WalletOutlined, CalendarOutlined, DashboardOutlined, ShoppingCartOutlined 
} from '@ant-design/icons';

const { Header, Content } = Layout;
const { Option } = Select;
const { TabPane } = Tabs;
const { Text, Title } = Typography;


interface Destination {
  id: number;
  name: string;
  type: string;
  price: number;
  rating: number;
  image: string;
  food: number;
  stay: number;
  transport: number;
  description: string;
  visitTime: string;
}

const initialDestinations: Destination[] = [
  { id: 1, name: "Đà Nẵng", type: "biển", price: 3000000, rating: 4.5, image: "https://vcdn1-dulich.vnecdn.net/2022/06/03/cauvang-1654247842-9403-1654247849.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=Swd6JjpStebEzT6WARcoOA", food: 1000000, stay: 1500000, transport: 500000, description: "Thành phố đáng sống nhất Việt Nam với những bãi biển xanh ngắt.", visitTime: "3 ngày 2 đêm" },
  { id: 2, name: "Sa Pa", type: "núi", price: 2500000, rating: 4.7, image: "https://cdn.baolaocai.vn/images/2c77a1fcf62764f842a62d823ed57061a8cec174a200849bfc759cfde097ca87/sapa-2.jpg", food: 800000, stay: 1000000, transport: 700000, description: "Chinh phục đỉnh Fansipan và khám phá bản làng trong sương mù.", visitTime: "2 ngày 1 đêm" },
  { id: 3, name: "Hội An", type: "thành phố", price: 1800000, rating: 4.8, image: "https://lalago.vn/wp-content/uploads/2025/08/pho-co-hoi-an-ve-dem-12-1024x576.jpg", food: 600000, stay: 900000, transport: 300000, description: "Vẻ đẹp hoài cổ của phố đèn lồng và những món ăn đặc sản.", visitTime: "2 ngày" },
  { id: 3, name: "Ninh Bình", type: "thành phố", price: 1800000, rating: 4.8, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVgi8Wwzszmg76Hg4ka2L-4bTueWsWY1lSUw&s", food: 600000, stay: 900000, transport: 300000, description: "Vẻ đẹp hoài cổ của phố đèn lồng và những món ăn đặc sản.", visitTime: "2 ngày" },
  { id: 3, name: "Nha Trang", type: "biển", price: 1800000, rating: 4.8, image: "https://cdn2.tuoitre.vn/471584752817336320/2023/4/18/tp-nha-trang-16818161974101240202452.jpeg", food: 600000, stay: 900000, transport: 300000, description: "Vẻ đẹp hoài cổ của phố đèn lồng và những món ăn đặc sản.", visitTime: "2 ngày" },
  { id: 3, name: "Bà Rịa Vũng Tàu", type: "biển", price: 1800000, rating: 4.8, image: "https://ik.imagekit.io/tvlk/blog/2024/07/ba-ria-vung-tau-thuoc-mien-nao-1-1024x651.jpeg?tr=q-70,c-at_max,w-1000,h-600", food: 600000, stay: 900000, transport: 300000, description: "Vẻ đẹp hoài cổ của phố đèn lồng và những món ăn đặc sản.", visitTime: "2 ngày" },
 
];

const TravelApp: React.FC = () => {
  const [destinations, setDestinations] = useState<Destination[]>(initialDestinations);
  const [filterType, setFilterType] = useState<string>("all");
  const [itinerary, setItinerary] = useState<Destination[]>([]);
  const [activeTab, setActiveTab] = useState<string>("1");
  const [form] = Form.useForm();
  const [editingId, setEditingId] = useState<number | null>(null);

  const budget = 10000000;
  const totalCost = itinerary.reduce((sum, d) => sum + d.price, 0);

 
  const addToItinerary = (d: Destination) => {
    setItinerary([...itinerary, d]);
    message.success({ content: `Đã thêm ${d.name} vào lịch trình!`, icon: <ShoppingCartOutlined style={{color: '#52c41a'}}/> });
  };

  const removeFromItinerary = (idx: number) => {
    setItinerary(itinerary.filter((_, i) => i !== idx));
  };

  const handleSave = (values: any) => {
    const cost = Number(values.food) + Number(values.stay) + Number(values.transport);
    const newDest = { ...values, id: editingId || Date.now(), price: cost, image: "https://picsum.photos/400/300?random=" + Math.random() };
    
    if (editingId) {
      setDestinations(destinations.map(d => d.id === editingId ? newDest : d));
      message.success("Cập nhật thành công!");
    } else {
      setDestinations([newDest, ...destinations]);
      message.success("Thêm địa điểm thành công!");
    }
    form.resetFields();
    setEditingId(null);
  };

  return (
    <ConfigProvider theme={{ token: { colorPrimary: '#6366f1', borderRadius: 12 } }}>
      <Layout style={{ minHeight: "100vh", background: "#f8fafc" }}>
        
     
        <style>{`
          .glass-header { background: rgba(255, 255, 255, 0.8) !important; backdrop-filter: blur(10px); border-bottom: 1px solid #e2e8f0; position: sticky; top: 0; z-index: 1000; }
          .travel-card { border: none; overflow: hidden; transition: all 0.3s ease; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); }
          .travel-card:hover { transform: translateY(-5px); box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1); }
          .stat-card { background: linear-gradient(135deg, #6366f1 0%, #a855f7 100%); border-radius: 16px; color: white; }
          .ant-statistic-title { color: rgba(255,255,255,0.8) !important; }
          .ant-statistic-content { color: white !important; font-weight: 700; }
        `}</style>

        <Header className="glass-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 5%' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ width: 40, height: 40, background: '#6366f1', borderRadius: 10, marginRight: 12, display: 'grid', placeItems: 'center' }}>
              <EnvironmentOutlined style={{ color: 'white', fontSize: 20 }} />
            </div>
            <Title level={4} style={{ margin: 0, color: '#1e293b' }}>ViệtTravel</Title>
          </div>
          <Menu 
            mode="horizontal" 
            selectedKeys={[activeTab]} 
            onClick={(e) => setActiveTab(e.key)}
            style={{ border: 'none', background: 'transparent', minWidth: 400 }}
            items={[
              { key: '1', icon: <EnvironmentOutlined />, label: 'Khám phá' },
              { key: '2', icon: <CalendarOutlined />, label: 'Lịch trình' },
              { key: '3', icon: <WalletOutlined />, label: 'Ngân sách' },
              { key: '4', icon: <DashboardOutlined />, label: 'Quản trị' },
            ]}
          />
        </Header>

        <Content style={{ padding: "40px 5%", maxWidth: 1400, margin: '0 auto', width: '100%' }}>
          
          
          {activeTab === "1" && (
            <div className="animate__animated animate__fadeIn">
              <div style={{ marginBottom: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <Title level={2}>Tìm kiếm niềm cảm hứng</Title>
                  <Text type="secondary">Khám phá những địa điểm tuyệt vời nhất cho chuyến đi của bạn</Text>
                </div>
                <Select size="large" defaultValue="all" style={{ width: 200 }} onChange={setFilterType}>
                  <Option value="all">Tất cả loại hình</Option>
                  <Option value="biển">Du lịch Biển</Option>
                  <Option value="núi">Vùng núi cao</Option>
                  <Option value="thành phố">Thành phố sôi động</Option>
                </Select>
              </div>

              <Row gutter={[24, 24]}>
                {destinations.filter(d => filterType === 'all' || d.type === filterType).map((d) => (
                  <Col xs={24} sm={12} lg={8} key={d.id}>
                    <Card
                      className="travel-card"
                      cover={<div style={{ position: 'relative' }}>
                        <img alt={d.name} src={d.image} style={{ height: 240, width: '100%', objectFit: 'cover' }} />
                        <Tag color="rgba(0,0,0,0.5)" style={{ position: 'absolute', top: 12, right: 12, backdropFilter: 'blur(4px)', border: 'none' }}>
                          {d.type.toUpperCase()}
                        </Tag>
                      </div>}
                    >
                      <div style={{ marginBottom: 12 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <Title level={4} style={{ margin: 0 }}>{d.name}</Title>
                          <Text strong style={{ color: '#6366f1', fontSize: 16 }}>{d.price.toLocaleString()}đ</Text>
                        </div>
                        <Rate disabled defaultValue={d.rating} style={{ fontSize: 12 }} />
                      </div>
                      <Text type="secondary" ellipsis={{ rows: 2 }}>{d.description}</Text>
                      <div style={{ marginTop: 20, display: 'flex', gap: 8 }}>
                        <Button type="primary" block icon={<PlusOutlined />} onClick={() => addToItinerary(d)}>Lên lịch</Button>
                      </div>
                    </Card>
                  </Col>
                ))}
              </Row>
            </div>
          )}

         
          {(activeTab === "2" || activeTab === "3") && (
            <Row gutter={32}>
              <Col lg={16}>
                <Card title={<Space><CalendarOutlined /> Lịch trình của bạn</Space>} style={{ borderRadius: 16 }}>
                  <List
                    itemLayout="horizontal"
                    dataSource={itinerary}
                    renderItem={(item, index) => (
                      <List.Item
                        actions={[<Button danger type="text" icon={<DeleteOutlined />} onClick={() => removeFromItinerary(index)} />]}
                      >
                        <List.Item.Meta
                          avatar={<Avatar shape="square" size={64} src={item.image} />}
                          title={<Text strong>{item.name}</Text>}
                          description={<Space split="|">
                            <Tag color="blue">{item.visitTime}</Tag>
                            <Text type="danger">{item.price.toLocaleString()} VND</Text>
                          </Space>}
                        />
                      </List.Item>
                    )}
                    locale={{ emptyText: <div style={{ padding: 40 }}><Text type="secondary">Chưa có điểm đến nào. Hãy quay lại tab Khám phá!</Text></div> }}
                  />
                </Card>
              </Col>
              <Col lg={8}>
                <Card className="stat-card">
                  <Statistic title="Dự toán tổng cộng" value={totalCost} suffix="VND" />
                  <div style={{ marginTop: 20 }}>
                    <Text style={{ color: 'white' }}>Tiến độ ngân sách ({Math.round(totalCost/budget*100)}%)</Text>
                    <Progress 
                      percent={Math.round((totalCost / budget) * 100)} 
                      strokeColor="#fff" 
                      trailColor="rgba(255,255,255,0.2)" 
                      status={totalCost > budget ? 'exception' : 'normal'} 
                    />
                  </div>
                  {totalCost > budget && (
                    <Alert 
                      style={{ marginTop: 16, background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white' }}
                      message="Vượt ngân sách!" 
                      type="error" showIcon 
                    />
                  )}
                </Card>
              </Col>
            </Row>
          )}

   
          {activeTab === "4" && (
            <div className="animate__animated animate__fadeInUp">
               <Card title="Quản lý dữ liệu hệ thống" style={{ borderRadius: 16 }}>
                 <Row gutter={24}>
                   <Col span={24} lg={8}>
                      <Title level={4}>{editingId ? "Sửa thông tin" : "Thêm địa điểm mới"}</Title>
                      <Form form={form} layout="vertical" onFinish={handleSave} initialValues={{ rating: 5 }}>
                        <Form.Item name="name" label="Tên điểm đến" rules={[{ required: true }]}><Input placeholder="Ví dụ: Phú Quốc" /></Form.Item>
                        <Row gutter={12}>
                          <Col span={12}>
                            <Form.Item name="type" label="Loại hình"><Select options={[{value:'biển', label:'Biển'}, {value:'núi', label:'Núi'}, {value:'thành phố', label:'Thành phố'}]}/></Form.Item>
                          </Col>
                          <Col span={12}>
                            <Form.Item name="visitTime" label="Thời gian"><Input placeholder="3 ngày 2 đêm" /></Form.Item>
                          </Col>
                        </Row>
                        <Space style={{ width: '100%', justifyContent: 'space-between' }}>
                          <Form.Item name="food" label="Ăn uống"><Input type="number" suffix="đ" /></Form.Item>
                          <Form.Item name="stay" label="Lưu trú"><Input type="number" suffix="đ" /></Form.Item>
                          <Form.Item name="transport" label="Di chuyển"><Input type="number" suffix="đ" /></Form.Item>
                        </Space>
                        <Button type="primary" block htmlType="submit" size="large">{editingId ? "Cập nhật" : "Tạo mới"}</Button>
                        {editingId && <Button block onClick={() => setEditingId(null)} style={{marginTop: 8}}>Hủy</Button>}
                      </Form>
                   </Col>
                   <Col span={24} lg={16}>
                      <Table 
                        dataSource={destinations} 
                        columns={[
                          { title: 'Địa điểm', dataIndex: 'name', key: 'name', render: (text, r) => <Space><Avatar src={r.image}/>{text}</Space> },
                          { title: 'Loại', dataIndex: 'type', render: (type) => <Tag color="blue">{type}</Tag> },
                          { title: 'Giá tham khảo', dataIndex: 'price', render: (p) => <b>{p.toLocaleString()}đ</b> },
                          { title: 'Thao tác', render: (_, r) => (
                            <Space>
                              <Button icon={<EditOutlined />} onClick={() => { setEditingId(r.id); form.setFieldsValue(r); }} />
                              <Popconfirm title="Xóa địa điểm này?" onConfirm={() => setDestinations(destinations.filter(d => d.id !== r.id))}>
                                <Button danger icon={<DeleteOutlined />} />
                              </Popconfirm>
                            </Space>
                          )}
                        ]}
                        rowKey="id"
                      />
                   </Col>
                 </Row>
               </Card>
            </div>
          )}

        </Content>
      </Layout>
    </ConfigProvider>
  );
};

export default TravelApp;