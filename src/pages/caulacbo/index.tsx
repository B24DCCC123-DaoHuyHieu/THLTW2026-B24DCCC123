import React, { useState } from 'react';
import { 
  Tabs, Table, Button, Space, Modal, Input, Tag, 
  Select, Row, Col, Card, Statistic, message, Form, Tooltip, Badge
} from 'antd';
import { 
  PlusOutlined, EditOutlined, DeleteOutlined, 
  CheckOutlined, CloseOutlined, HistoryOutlined, SwapOutlined 
} from '@ant-design/icons';

export default function Caulacbo() {
  const [formClub] = Form.useForm();
  const [formApp] = Form.useForm();


  const [clubs, setClubs] = useState([
    { id: '1', name: 'CLB Guitar PTIT', createdAt: '2023-01-01', leader: 'Nguyễn Văn A', isActive: true, description: '<b>Đam mê</b> âm nhạc và kết nối.' },
    { id: '2', name: 'CLB Bóng Đá', createdAt: '2023-05-20', leader: 'Trần Văn B', isActive: true, description: 'Rèn luyện <u>sức khỏe</u> và thi đấu.' },
  ]);


  const [applications, setApplications] = useState([
    { id: '1', fullName: 'Lê Văn C', phone: '0987654321', email: 'c@gmail.com', gender: 'Nam', address: 'Hà Nội', strength: 'Đàn giỏi', clubId: '1', reason: 'Muốn học hỏi', status: 'Pending', history: [] },
    { id: '2', fullName: 'Nguyễn Thị D', phone: '0123456789', email: 'd@gmail.com', gender: 'Nữ', address: 'Hải Phòng', strength: 'Hát hay', clubId: '1', reason: 'Giao lưu bạn bè', status: 'Approved', history: [] },
    { id: '3', fullName: 'Hoàng Văn E', phone: '0999888777', email: 'e@gmail.com', gender: 'Nam', address: 'Bắc Ninh', strength: 'Chạy nhanh', clubId: '2', reason: 'Rèn luyện thể lực', status: 'Pending', history: [] },
  ]);
  
  const [selectedAppKeys, setSelectedAppKeys] = useState<any[]>([]);
  const [selectedMemberKeys, setSelectedMemberKeys] = useState<any[]>([]);
  
  const [modalClub, setModalClub] = useState({ visible: false, isEdit: false, recordId: '' });
  const [modalApp, setModalApp] = useState({ visible: false, isEdit: false, recordId: '' });
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [isChangeClubModalOpen, setIsChangeClubModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  
  const [rejectReason, setRejectReason] = useState('');
  const [targetClubId, setTargetClubId] = useState('');
  const [currentHistory, setCurrentHistory] = useState<string[]>([]);
  const [searchApp, setSearchApp] = useState('');


  

  const handleOpenClubModal = (isEdit: boolean, record?: any) => {
    setModalClub({ visible: true, isEdit, recordId: record ? record.id : '' });
    if (isEdit && record) formClub.setFieldsValue(record);
    else formClub.resetFields();
  };

  const handleSaveClub = () => {
    formClub.validateFields().then(values => {
      if (modalClub.isEdit) {
        setClubs(clubs.map(c => c.id === modalClub.recordId ? { ...c, ...values } : c));
        message.success("Cập nhật CLB thành công!");
      } else {
        const newClub = { id: Math.random().toString(), ...values, createdAt: new Date().toISOString().slice(0, 10) };
        setClubs([...clubs, newClub]);
        message.success("Thêm mới CLB thành công!");
      }
      setModalClub({ visible: false, isEdit: false, recordId: '' });
    });
  };

  const handleDeleteClub = (id: string) => {
    setClubs(clubs.filter(c => c.id !== id));
    message.success("Đã xóa CLB!");
  };




  const handleOpenAppModal = (isEdit: boolean, record?: any) => {
    setModalApp({ visible: true, isEdit, recordId: record ? record.id : '' });
    if (isEdit && record) formApp.setFieldsValue(record);
    else formApp.resetFields();
  };

  const handleSaveApp = () => {
    formApp.validateFields().then(values => {
      if (modalApp.isEdit) {
        setApplications(applications.map(a => a.id === modalApp.recordId ? { ...a, ...values } : a));
        message.success("Cập nhật đơn thành công!");
      } else {
        const newApp = { id: Math.random().toString(), ...values, status: 'Pending', history: [] };
        setApplications([...applications, newApp]);
        message.success("Tạo đơn đăng ký thành công!");
      }
      setModalApp({ visible: false, isEdit: false, recordId: '' });
    });
  };

  
  
  
  const handleApproveMany = () => {
    setApplications(applications.map(app => 
      selectedAppKeys.includes(app.id) 
        ? { ...app, status: 'Approved', history: [...app.history, `Admin Approved lúc ${new Date().toLocaleTimeString()}`] } 
        : app
    ));
    setSelectedAppKeys([]);
    message.success('Duyệt thành công!');
  };

  const handleRejectMany = () => {
    if (!rejectReason) return message.error("Bắt buộc nhập lý do từ chối!");
    setApplications(applications.map(app => 
      selectedAppKeys.includes(app.id) 
        ? { ...app, status: 'Rejected', history: [...app.history, `Admin Rejected lúc ${new Date().toLocaleTimeString()} với lý do: ${rejectReason}`] } 
        : app
    ));
    setIsRejectModalOpen(false);
    setSelectedAppKeys([]);
    setRejectReason('');
    message.success('Đã từ chối đơn!');
  };

  const handleChangeClub = () => {
    if (!targetClubId) return message.error("Vui lòng chọn CLB!");
    setApplications(applications.map(app => 
      selectedMemberKeys.includes(app.id) ? { ...app, clubId: targetClubId } : app
    ));
    setIsChangeClubModalOpen(false);
    setSelectedMemberKeys([]);
    message.success("Chuyển CLB thành công!");
  };

  return (
    <div style={{ padding: 24, background: '#f0f2f5', minHeight: '100vh' }}>
      <Card title={<h2 style={{ margin: 0, color: '#1890ff' }}>QUẢN LÝ CÂU LẠC BỘ & ĐƠN ĐĂNG KÝ</h2>} bordered={false}>
        <Tabs defaultActiveKey="1" type="card">
          
         
          <Tabs.TabPane tab="Danh sách Câu lạc bộ" key="1">
            <Button type="primary" icon={<PlusOutlined />} style={{ marginBottom: 16 }} onClick={() => handleOpenClubModal(false)}>
              Thêm CLB Mới
            </Button>
            <Table 
              dataSource={clubs} rowKey="id" bordered
              columns={[
                { title: 'Tên CLB', dataIndex: 'name', sorter: (a, b) => a.name.localeCompare(b.name) },
                { title: 'Ngày thành lập', dataIndex: 'createdAt' },
                { title: 'Mô tả', dataIndex: 'description', render: (text) => <div dangerouslySetInnerHTML={{ __html: text }} /> },
                { title: 'Chủ nhiệm', dataIndex: 'leader' },
                { title: 'Hoạt động', dataIndex: 'isActive', render: (val) => val ? <Tag color="green">Có</Tag> : <Tag color="red">Không</Tag> },
                { title: 'Thao tác', render: (_, record) => (
                  <Space>
                    <Tooltip title="Chỉnh sửa"><Button icon={<EditOutlined />} onClick={() => handleOpenClubModal(true, record)} /></Tooltip>
                    <Tooltip title="Xóa"><Button danger icon={<DeleteOutlined />} onClick={() => handleDeleteClub(record.id)} /></Tooltip>
                  </Space>
                )}
              ]}
            />
          </Tabs.TabPane>

          
          <Tabs.TabPane tab=" Quản lý Đơn đăng ký" key="2">
            <Row gutter={16} style={{ marginBottom: 16 }}>
              <Col span={8}>
                <Input.Search placeholder="Tìm kiếm theo họ tên..." onChange={e => setSearchApp(e.target.value)} />
              </Col>
              <Col span={16} style={{ textAlign: 'right' }}>
                <Space>
                  <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenAppModal(false)}>Tạo Đơn</Button>
                  <Button type="primary" icon={<CheckOutlined />} onClick={handleApproveMany} disabled={selectedAppKeys.length === 0} style={{ background: '#52c41a', borderColor: '#52c41a' }}>Duyệt {selectedAppKeys.length} đơn</Button>
                  <Button danger icon={<CloseOutlined />} onClick={() => setIsRejectModalOpen(true)} disabled={selectedAppKeys.length === 0}>Từ chối {selectedAppKeys.length} đơn</Button>
                </Space>
              </Col>
            </Row>
            <Table 
              rowSelection={{ selectedRowKeys: selectedAppKeys, onChange: setSelectedAppKeys }}
              dataSource={applications.filter(a => a.fullName.toLowerCase().includes(searchApp.toLowerCase()))} 
              rowKey="id" bordered scroll={{ x: 1000 }}
              columns={[
                { title: 'Họ tên', dataIndex: 'fullName', fixed: 'left' },
                { title: 'Email', dataIndex: 'email' },
                { title: 'SĐT', dataIndex: 'phone' },
                { title: 'Giới tính', dataIndex: 'gender' },
                { title: 'CLB đăng ký', dataIndex: 'clubId', render: (id) => clubs.find(c => c.id === id)?.name },
                { title: 'Trạng thái', dataIndex: 'status', render: (s) => (
                  <Tag color={s === 'Approved' ? 'green' : s === 'Rejected' ? 'red' : 'orange'}>{s}</Tag>
                )},
                { title: 'Lịch sử', render: (_, record) => (
                  <Button size="small" icon={<HistoryOutlined />} onClick={() => { setCurrentHistory(record.history || []); setIsHistoryModalOpen(true); }}>Xem</Button>
                )},
                { title: 'Thao tác', fixed: 'right', width: 120, render: (_, record) => (
                  <Space>
                    <Tooltip title="Sửa"><Button size="small" icon={<EditOutlined />} onClick={() => handleOpenAppModal(true, record)} /></Tooltip>
                    <Tooltip title="Xóa"><Button size="small" danger icon={<DeleteOutlined />} onClick={() => { setApplications(applications.filter(a => a.id !== record.id)); message.success("Đã xóa đơn!"); }} /></Tooltip>
                  </Space>
                )}
              ]}
            />
          </Tabs.TabPane>

         
          <Tabs.TabPane tab="Quản lý Thành viên" key="3">
            <Button type="primary" icon={<SwapOutlined />} style={{ marginBottom: 16 }} onClick={() => setIsChangeClubModalOpen(true)} disabled={selectedMemberKeys.length === 0}>
              Đổi CLB cho {selectedMemberKeys.length} TV
            </Button>
            <Table 
              rowSelection={{ selectedRowKeys: selectedMemberKeys, onChange: setSelectedMemberKeys }}
              dataSource={applications.filter(a => a.status === 'Approved')} rowKey="id" bordered
              columns={[
                { title: 'Họ tên', dataIndex: 'fullName' },
                { title: 'Email', dataIndex: 'email' },
                { title: 'SĐT', dataIndex: 'phone' },
                { title: 'CLB Hiện tại', dataIndex: 'clubId', render: (id) => clubs.find(c => c.id === id)?.name },
              ]}
            />
          </Tabs.TabPane>

   
          <Tabs.TabPane tab="Báo cáo & Thống kê" key="4">
            <Row gutter={16}>
              <Col span={6}><Card><Statistic title="Tổng CLB" value={clubs.length} valueStyle={{ color: '#1890ff' }} /></Card></Col>
              <Col span={6}><Card><Statistic title="Đơn Chờ Duyệt (Pending)" value={applications.filter(a => a.status === 'Pending').length} valueStyle={{ color: '#faad14' }} /></Card></Col>
              <Col span={6}><Card><Statistic title="Đơn Đã Duyệt (Approved)" value={applications.filter(a => a.status === 'Approved').length} valueStyle={{ color: '#52c41a' }} /></Card></Col>
              <Col span={6}><Card><Statistic title="Đơn Bị Từ Chối (Rejected)" value={applications.filter(a => a.status === 'Rejected').length} valueStyle={{ color: '#ff4d4f' }} /></Card></Col>
            </Row>
          </Tabs.TabPane>
        </Tabs>
      </Card>

      
      <Modal title={modalClub.isEdit ? "Sửa Câu Lạc Bộ" : "Thêm Câu Lạc Bộ"} visible={modalClub.visible} onOk={handleSaveClub} onCancel={() => setModalClub({ visible: false, isEdit: false, recordId: '' })}>
        <Form form={formClub} layout="vertical">
          <Form.Item name="name" label="Tên CLB" rules={[{ required: true, message: 'Hãy điền tên!' }]}><Input /></Form.Item>
          <Form.Item name="leader" label="Chủ nhiệm" rules={[{ required: true, message: 'Hãy điền tên chủ nhiệm!' }]}><Input /></Form.Item>
          <Form.Item name="description" label="Mô tả (Hỗ trợ HTML)"><Input.TextArea placeholder="Nhập mô tả..." /></Form.Item>
          <Form.Item name="isActive" label="Trạng thái Hoạt động" valuePropName="checked" initialValue={true}>
            <Select><Select.Option value={true}>Có</Select.Option><Select.Option value={false}>Không</Select.Option></Select>
          </Form.Item>
        </Form>
      </Modal>

      
      <Modal title={modalApp.isEdit ? "Sửa đơn đăng ký" : "Tạo đơn mới"} visible={modalApp.visible} onOk={handleSaveApp} onCancel={() => setModalApp({ visible: false, isEdit: false, recordId: '' })}>
        <Form form={formApp} layout="vertical">
          <Form.Item name="fullName" label="Họ tên" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="email" label="Email" rules={[{ type: 'email', required: true }]}><Input /></Form.Item>
          <Form.Item name="phone" label="Số điện thoại" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="gender" label="Giới tính" initialValue="Nam"><Select><Select.Option value="Nam">Nam</Select.Option><Select.Option value="Nữ">Nữ</Select.Option></Select></Form.Item>
          <Form.Item name="address" label="Địa chỉ"><Input /></Form.Item>
          <Form.Item name="strength" label="Sở trường"><Input /></Form.Item>
          <Form.Item name="clubId" label="Chọn CLB" rules={[{ required: true }]}>
            <Select>{clubs.map(c => <Select.Option key={c.id} value={c.id}>{c.name}</Select.Option>)}</Select>
          </Form.Item>
          <Form.Item name="reason" label="Lý do đăng ký"><Input.TextArea /></Form.Item>
        </Form>
      </Modal>

      
      <Modal title="Lý do từ chối đơn" visible={isRejectModalOpen} onOk={handleRejectMany} onCancel={() => setIsRejectModalOpen(false)}>
        <p style={{ color: 'red' }}>* Bắt buộc phải nhập lý do từ chối để lưu vào lịch sử</p>
        <Input.TextArea value={rejectReason} onChange={e => setRejectReason(e.target.value)} placeholder="Nhập lý do..." rows={4} />
      </Modal>


      <Modal title="Chọn CLB muốn chuyển đến" visible={isChangeClubModalOpen} onOk={handleChangeClub} onCancel={() => setIsChangeClubModalOpen(false)}>
        <p>Bạn đang chuyển CLB cho <b>{selectedMemberKeys.length}</b> thành viên đã chọn.</p>
        <Select style={{ width: '100%' }} onChange={setTargetClubId} placeholder="Chọn CLB đích">
          {clubs.map(c => <Select.Option key={c.id} value={c.id}>{c.name}</Select.Option>)}
        </Select>
      </Modal>


      <Modal title="Lịch sử thao tác đơn" visible={isHistoryModalOpen} onOk={() => setIsHistoryModalOpen(false)} onCancel={() => setIsHistoryModalOpen(false)}>
        {currentHistory.length === 0 ? <p>Chưa có thao tác duyệt/từ chối nào được ghi lại.</p> : (
          <ul>{currentHistory.map((h, i) => <li key={i}>{h}</li>)}</ul>
        )}
      </Modal>
    </div>
  );
}