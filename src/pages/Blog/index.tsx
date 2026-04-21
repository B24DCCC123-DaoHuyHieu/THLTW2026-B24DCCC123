import React, { useState, useEffect, useMemo } from 'react';
import { 
  Table, Button, Modal, Form, Input, Select, Space, message, 
  Card, Row, Col, Typography, Tag, Popconfirm, Avatar, Divider, 
  Badge, Statistic, Progress, Empty, Tooltip, BackTop, List
} from 'antd';
import { 
  EditOutlined, DeleteOutlined, PlusOutlined, ArrowLeftOutlined, 
  EyeOutlined, CalendarOutlined, UserOutlined, GithubOutlined, 
  LinkedinOutlined, SearchOutlined, MessageOutlined, ClockCircleOutlined,
  FireOutlined, BarChartOutlined, SendOutlined
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;

// --- Interfaces ---
interface CommentItem {
  id: number;
  user: string;
  text: string;
  date: string;
}

interface Post {
  id: number;
  key: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  author: string;
  date: string;
  tags: string[];
  status: 'Draft' | 'Published';
  views: number;
  thumbnail: string;
  comments: CommentItem[];
}

const BlogPage: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('pro_blog_v6_final');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [view, setView] = useState<'home' | 'admin' | 'detail' | 'about'>('home');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | 'Draft' | 'Published'>('All');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [commentInput, setCommentInput] = useState('');
  
  const [form] = Form.useForm();

  useEffect(() => {
    localStorage.setItem('pro_blog_v6_final', JSON.stringify(posts));
  }, [posts]);

  // --- Logic Helpers ---
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    posts.forEach(p => p.tags?.forEach(t => tags.add(t)));
    return Array.from(tags);
  }, [posts]);

  const generateSlug = (title: string) => {
    if (!title) return '';
    return title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
  };


  const handleSave = (values: any) => {
    if (editingId) {
      const updated = posts.map(p => p.id === editingId ? { ...p, ...values, slug: generateSlug(values.title) } : p);
      setPosts(updated);
      message.success('Cập nhật thành công!');
    } else {
      const newPost: Post = {
        ...values,
        id: Date.now(),
        key: Date.now().toString(),
        slug: generateSlug(values.title),
        views: 0,
        date: new Date().toLocaleDateString('vi-VN'),
        comments: [],
        thumbnail: values.thumbnail || `https://picsum.photos/seed/${Date.now()}/800/400`
      };
      setPosts([newPost, ...posts]);
      message.success('Đã xuất bản bài viết!');
    }
    setIsModalOpen(false);
    form.resetFields();
  };

  const handleAddComment = () => {
    if (!commentInput.trim() || !selectedPost) return;
    const newComment: CommentItem = {
      id: Date.now(),
      user: "Khách ghé thăm",
      text: commentInput,
      date: new Date().toLocaleString('vi-VN')
    };
    const updatedPosts = posts.map(p => p.id === selectedPost.id ? { ...p, comments: [newComment, ...(p.comments || [])] } : p);
    setPosts(updatedPosts);
    setSelectedPost({ ...selectedPost, comments: [newComment, ...(selectedPost.comments || [])] });
    setCommentInput('');
    message.success('Đã gửi bình luận!');
  };

  const openDetail = (post: Post) => {
    const updatedPosts = posts.map(p => p.id === post.id ? { ...p, views: p.views + 1 } : p);
    setPosts(updatedPosts);
    setSelectedPost(updatedPosts.find(p => p.id === post.id) || post);
    setView('detail');
    window.scrollTo(0, 0);
  };


  const renderDetail = () => {
    if (!selectedPost) return null;
    return (
      <div style={{ maxWidth: 850, margin: '40px auto', padding: '0 20px' }}>
        <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => setView('home')} style={{ marginBottom: 20 }}>Quay lại</Button>
        <img src={selectedPost.thumbnail} style={{ width: '100%', height: 400, objectFit: 'cover', borderRadius: 20, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
        
        <div style={{ textAlign: 'center', marginTop: 30 }}>
          <Space>{selectedPost.tags?.map(t => <Tag color="blue" key={t}>#{t}</Tag>)}</Space>
          <Title level={1} style={{ marginTop: 20 }}>{selectedPost.title}</Title>
          <Space split={<Divider type="vertical" />} style={{ color: '#8c8c8c' }}>
            <span><UserOutlined /> {selectedPost.author}</span>
            <span><CalendarOutlined /> {selectedPost.date}</span>
            <span><EyeOutlined /> {selectedPost.views} views</span>
          </Space>
        </div>

        <Divider />
        <div style={{ fontSize: 18, lineHeight: 2, whiteSpace: 'pre-wrap', color: '#333', minHeight: '200px' }}>{selectedPost.content}</div>

        <Divider orientation="left"><MessageOutlined /> Bình luận ({selectedPost.comments?.length || 0})</Divider>
        <div style={{ background: '#f9f9f9', padding: 25, borderRadius: 20 }}>
          <Space.Compact style={{ width: '100%', marginBottom: 30 }}>
            <Input 
              placeholder="Viết bình luận..." 
              value={commentInput} 
              onChange={e => setCommentInput(e.target.value)}
              onPressEnter={handleAddComment}
            />
            <Button type="primary" icon={<SendOutlined />} onClick={handleAddComment}>Gửi</Button>
          </Space.Compact>

          <List
            dataSource={selectedPost.comments}
            renderItem={item => (
              <List.Item>
                <List.Item.Meta
                  avatar={<Avatar src={`https://api.dicebear.com/7.x/identicon/svg?seed=${item.id}`} />}
                  title={<Text strong>{item.user} <Text type="secondary" style={{ fontWeight: 400, fontSize: 12 }}>• {item.date}</Text></Text>}
                  description={item.text}
                />
              </List.Item>
            )}
            locale={{ emptyText: <Empty description="Chưa có bình luận nào" /> }}
          />
        </div>
      </div>
    );
  };

  // --- RENDER ADMIN ---
  const renderAdmin = () => {
    const totalViews = posts.reduce((sum, p) => sum + p.views, 0);
    return (
      <div style={{ padding: 40 }}>
        <Row gutter={24} style={{ marginBottom: 32 }}>
          <Col span={6}><Card bordered={false} style={{ background: '#f0f5ff' }}><Statistic title="Bài viết" value={posts.length} prefix={<BarChartOutlined />} /></Card></Col>
          <Col span={6}><Card bordered={false} style={{ background: '#f6ffed' }}><Statistic title="Lượt xem" value={totalViews} prefix={<FireOutlined style={{color: 'red'}} />} /></Card></Col>
          <Col span={12}><Card bordered={false}><Text type="secondary">Tỉ lệ xuất bản</Text><Progress percent={Math.round((posts.filter(p=>p.status==='Published').length/posts.length)*100) || 0} /></Card></Col>
        </Row>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
          <Space>
            <Input prefix={<SearchOutlined />} placeholder="Tìm kiếm..." onChange={e => setSearchQuery(e.target.value)} />
            <Select defaultValue="All" onChange={(v:any) => setFilterStatus(v)} style={{ width: 120 }}>
              <Option value="All">Tất cả</Option>
              <Option value="Published">Đã đăng</Option>
              <Option value="Draft">Nháp</Option>
            </Select>
          </Space>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditingId(null); form.resetFields(); setIsModalOpen(true); }} shape="round">Viết bài mới</Button>
        </div>

        <Table 
          dataSource={posts.filter(p => (filterStatus === 'All' || p.status === filterStatus) && p.title.toLowerCase().includes(searchQuery.toLowerCase()))}
          columns={[
            { title: 'Tiêu đề', dataIndex: 'title', key: 'title' },
            { title: 'Trạng thái', dataIndex: 'status', render: (s) => <Badge status={s==='Published'?'success':'default'} text={s} /> },
            { title: 'Views', dataIndex: 'views' },
            { title: 'Thao tác', render: (_, record) => (
              <Space>
                <Button type="text" icon={<EditOutlined />} onClick={() => { setEditingId(record.id); form.setFieldsValue(record); setIsModalOpen(true); }} />
                <Popconfirm title="Xác nhận xóa?" onConfirm={() => setPosts(posts.filter(p => p.id !== record.id))}><Button type="text" danger icon={<DeleteOutlined />} /></Popconfirm>
              </Space>
            )}
          ]}
        />
      </div>
    );
  };

  return (
    <div style={{ minHeight: '100vh', background: '#fff' }}>
      <BackTop />
      <nav style={{ height: 70, padding: '0 50px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #f0f0f0', sticky: 'top', background: '#fff', zIndex: 1000 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => setView('home')}>
          <Avatar shape="square" style={{ background: '#1890ff' }}>B</Avatar>
          <Title level={4} style={{ margin: 0 }}>MODERN_BLOG</Title>
        </div>
        <Space size={24}>
          <Button type={view === 'home' ? 'link' : 'text'} onClick={() => setView('home')}>Khám phá</Button>
          <Button type={view === 'about' ? 'link' : 'text'} onClick={() => setView('about')}>Tác giả</Button>
          <Button type={view === 'admin' ? 'primary' : 'default'} onClick={() => setView('admin')} shape="round">Quản trị</Button>
        </Space>
      </nav>

      <main>
        {view === 'home' && (
          <div style={{ padding: '50px' }}>
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <Title level={1}>Chia sẻ & Kết nối</Title>
              <Space wrap>
                <Tag color={!selectedTag ? 'blue' : 'default'} style={{ cursor: 'pointer' }} onClick={() => setSelectedTag(null)}>Tất cả</Tag>
                {allTags.map(tag => (
                  <Tag key={tag} color={selectedTag === tag ? 'blue' : 'default'} style={{ cursor: 'pointer' }} onClick={() => setSelectedTag(tag)}>#{tag}</Tag>
                ))}
              </Space>
            </div>

            <Row gutter={[24, 32]}>
              {posts.filter(p => p.status === 'Published' && (!selectedTag || p.tags?.includes(selectedTag))).map(p => (
                <Col xs={24} sm={12} lg={8} key={p.id}>
                  <Card hoverable onClick={() => openDetail(p)} cover={<img src={p.thumbnail} style={{ height: 200, objectFit: 'cover' }} />}>
                    <Title level={4} ellipsis={{rows: 1}}>{p.title}</Title>
                    <Paragraph type="secondary" ellipsis={{ rows: 2 }}>{p.summary}</Paragraph>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 15 }}>
                      <Text strong><UserOutlined /> {p.author}</Text>
                      <Text type="secondary">{p.date}</Text>
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>
            {posts.length === 0 && <Empty description="Chưa có bài viết." />}
          </div>
        )}

        {view === 'detail' && renderDetail()}
        {view === 'admin' && renderAdmin()}
        
        {view === 'about' && (
          <div style={{ padding: '80px 20px', textAlign: 'center' }}>
            <Avatar size={120} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiWGco9MWi9FKv4kzfYPeEKPk-9j8Z5rTrEA&s" style={{ marginBottom: 20 }} />
            <Title>Nguyễn Văn A</Title>
            <Paragraph style={{ maxWidth: 500, margin: '0 auto', fontSize: 16 }}>
              Lập trình viên đam mê sáng tạo nội dung và xây dựng cộng đồng.
            </Paragraph>
            <Divider />
            <Space size="large">
              <Button icon={<GithubOutlined />} />
              <Button type="primary" icon={<LinkedinOutlined />}>Follow me</Button>
            </Space>
          </div>
        )}
      </main>

      <Modal 
        title={editingId ? "Sửa bài viết" : "Viết bài mới"} 
        visible={isModalOpen} 
        open={isModalOpen} 
        onOk={() => form.submit()} 
        onCancel={() => setIsModalOpen(false)} 
        width={750}
      >
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Form.Item name="title" label="Tiêu đề" rules={[{ required: true }]}><Input /></Form.Item>
          <Row gutter={16}>
            <Col span={12}><Form.Item name="author" label="Tác giả" rules={[{ required: true }]}><Input /></Form.Item></Col>
            <Col span={12}><Form.Item name="status" label="Trạng thái" initialValue="Published"><Select><Option value="Published">Công khai</Option><Option value="Draft">Nháp</Option></Select></Form.Item></Col>
          </Row>
          <Form.Item name="tags" label="Thẻ bài viết"><Select mode="tags" placeholder="Nhập tag và Enter" /></Form.Item>
          <Form.Item name="thumbnail" label="URL Ảnh nền"><Input /></Form.Item>
          <Form.Item name="summary" label="Tóm tắt"><Input.TextArea rows={2} /></Form.Item>
          <Form.Item name="content" label="Nội dung"><Input.TextArea rows={8} /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default BlogPage;