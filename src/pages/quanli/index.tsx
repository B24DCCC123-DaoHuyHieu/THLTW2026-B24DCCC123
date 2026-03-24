import React, { useState } from 'react';
import { 
  Card, Tabs, Form, Input, Select, Button, Table, 
  Space, Tag, message, Divider, Descriptions, InputNumber 
} from 'antd';

const { TabPane } = Tabs;
const { Option } = Select;


const QuanLyVanBang = () => {
 
  const [soVanBangs, setSoVanBangs] = useState([
    { id: 1, nam: 2025, currentSoVaoSo: 10 },
    { id: 2, nam: 2026, currentSoVaoSo: 0 } 
  ]);


  const [quyetDinhs, setQuyetDinhs] = useState([
    { id: 1, soQD: 'QD/2026/01', ngay: '2026-01-15', trichYeu: 'Tốt nghiệp đợt 1 - 2026', soVanBangId: 2, luotTraCuu: 0 },
    { id: 2, soQD: 'QD/2026/02', ngay: '2026-03-20', trichYeu: 'Tốt nghiệp đợt 2 - 2026', soVanBangId: 2, luotTraCuu: 0 }
  ]);


  const [cauHinhFields, setCauHinhFields] = useState([
    { id: '1', ten: 'Dân tộc', kieu: 'String' },
    { id: '2', ten: 'Nơi sinh', kieu: 'String' },
    { id: '3', ten: 'Điểm trung bình', kieu: 'Number' }
  ]);


  const [danhSachVanBang, setDanhSachVanBang] = useState<any[]>([]);


  const [searchResult, setSearchResult] = useState<any>(null);



 
  const onAddConfig = (values: any) => {
    const newField = { id: Date.now().toString(), ...values };
    setCauHinhFields([...cauHinhFields, newField]);
    message.success('Đã cập nhật biểu mẫu phụ lục!');
  };

 
  const onAddVanBang = (values: any) => {
    const qd = quyetDinhs.find(q => q.id === values.quyetDinhId);
    if (!qd) return;

    const indexSo = soVanBangs.findIndex(s => s.id === qd.soVanBangId);
    const newSoVaoSo = soVanBangs[indexSo].currentSoVaoSo + 1;

  
    const newSoVanBangs = [...soVanBangs];
    newSoVanBangs[indexSo].currentSoVaoSo = newSoVaoSo;
    setSoVanBangs(newSoVanBangs);


    const newRecord = {
      ...values,
      id: Date.now(),
      soVaoSo: newSoVaoSo, 
    };
    setDanhSachVanBang([...danhSachVanBang, newRecord]);
    message.success(`Đã cấp bằng thành công! Số vào sổ: ${newSoVaoSo}`);
  };


  const onSearch = (values: any) => {
    // Kiểm tra ít nhất 2 tham số
    const filledFields = Object.keys(values).filter(key => values[key] !== undefined && values[key] !== '');
    if (filledFields.length < 2) {
      return message.warning('Vui lòng nhập ít nhất 2 thông tin để tra cứu!');
    }

    const found = danhSachVanBang.find(vb => 
      (values.soHieu && vb.soHieu === values.soHieu) ||
      (values.msv && vb.msv === values.msv) ||
      (values.hoTen && vb.hoTen.toLowerCase().includes(values.hoTen.toLowerCase()))
    );

    if (found) {
    
      setQuyetDinhs(prev => prev.map(q => q.id === found.quyetDinhId ? { ...q, luotTraCuu: q.luotTraCuu + 1 } : q));
      setSearchResult(found);
    } else {
      setSearchResult('NOT_FOUND');
    }
  };

  return (
    <div style={{ padding: '30px', background: '#f5f5f5', minHeight: '100vh' }}>
      <Card title={<h2 style={{ textAlign: 'center', color: '#1890ff' }}>HỆ THỐNG QUẢN LÝ VĂN BẰNG</h2>} bordered={false}>
        <Tabs defaultActiveKey="1" type="card">
          
     
          <TabPane tab="1. Cấu hình Phụ lục" key="1">
            <Form layout="inline" onFinish={onAddConfig} style={{ marginBottom: 20 }}>
              <Form.Item name="ten" label="Tên trường" rules={[{ required: true }]}><Input /></Form.Item>
              <Form.Item name="kieu" label="Kiểu dữ liệu" initialValue="String">
                <Select style={{ width: 150 }}>
                  <Option value="String">String</Option>
                  <Option value="Number">Number</Option>
                  <Option value="Date">Date</Option>
                </Select>
              </Form.Item>
              <Button type="primary" htmlType="submit">Thêm trường mới</Button>
            </Form>
            <Table 
              dataSource={cauHinhFields} 
              columns={[{ title: 'Tên trường', dataIndex: 'ten' }, { title: 'Kiểu dữ liệu', dataIndex: 'kieu' }]} 
              rowKey="id" pagination={false} size="small"
            />
          </TabPane>

       
          <TabPane tab="2. Quyết định & Thống kê" key="2">
            <Table 
              dataSource={quyetDinhs} 
              columns={[
                { title: 'Số QĐ', dataIndex: 'soQD' },
                { title: 'Trích yếu', dataIndex: 'trichYeu' },
                { title: 'Ngày ban hành', dataIndex: 'ngay' },
                { title: 'Lượt tra cứu', dataIndex: 'luotTraCuu', render: (val) => <Tag color="orange">{val} lượt</Tag> }
              ]} 
              rowKey="id"
            />
          </TabPane>

      
          <TabPane tab="3. Cấp mới Văn bằng" key="3">
            <Form layout="vertical" onFinish={onAddVanBang} style={{ maxWidth: 800 }}>
              <Space style={{ width: '100%' }} direction="vertical">
                <Form.Item name="quyetDinhId" label="Chọn Quyết định tốt nghiệp" rules={[{ required: true }]}>
                  <Select placeholder="Chọn quyết định">
                    {quyetDinhs.map(q => <Option key={q.id} value={q.id}>{q.soQD} - {q.trichYeu}</Option>)}
                  </Select>
                </Form.Item>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <Form.Item name="soHieu" label="Số hiệu văn bằng" rules={[{ required: true }]}><Input /></Form.Item>
                  <Form.Item name="msv" label="Mã sinh viên" rules={[{ required: true }]}><Input /></Form.Item>
                  <Form.Item name="hoTen" label="Họ tên sinh viên" rules={[{ required: true }]}><Input /></Form.Item>
                  <Form.Item name="ngaySinh" label="Ngày sinh" rules={[{ required: true }]}><Input type="date" /></Form.Item>
                </div>
              </Space>

              <Divider orientation="left">Thông tin phụ lục (Dựa trên cấu hình)</Divider>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                {cauHinhFields.map(f => (
                  <Form.Item key={f.id} name={['phuLuc', f.id]} label={f.ten}>
                    <Input type={f.kieu === 'Number' ? 'number' : f.kieu === 'Date' ? 'date' : 'text'} />
                  </Form.Item>
                ))}
              </div>
              <Button type="primary" size="large" block htmlType="submit">Xác nhận cấp bằng (Số vào sổ tự động tăng)</Button>
            </Form>
          </TabPane>


          <TabPane tab="4. Tra cứu công khai" key="4">
            <Card type="inner" title="Nhập thông tin tra cứu">
              <Form layout="inline" onFinish={onSearch}>
                <Form.Item name="soHieu" label="Số hiệu"><Input /></Form.Item>
                <Form.Item name="msv" label="Mã SV"><Input /></Form.Item>
                <Form.Item name="hoTen" label="Họ tên"><Input /></Form.Item>
                <Button type="primary" htmlType="submit">Tìm kiếm</Button>
              </Form>
            </Card>

            {searchResult && searchResult !== 'NOT_FOUND' && (
              <Card style={{ marginTop: 20, borderColor: '#1890ff' }} title="THÔNG TIN CHI TIẾT VĂN BẰNG">
                <Descriptions bordered column={2}>
                  <Descriptions.Item label="Họ tên">{searchResult.hoTen}</Descriptions.Item>
                  <Descriptions.Item label="Mã sinh viên">{searchResult.msv}</Descriptions.Item>
                  <Descriptions.Item label="Số hiệu văn bằng">{searchResult.soHieu}</Descriptions.Item>
                  <Descriptions.Item label="Số vào sổ">
                    <Tag color="green" style={{ fontSize: '14px' }}>{searchResult.soVaoSo}</Tag>
                  </Descriptions.Item>
                  <Descriptions.Item label="Ngày sinh">{searchResult.ngaySinh}</Descriptions.Item>
                  {cauHinhFields.map(f => (
                    <Descriptions.Item key={f.id} label={f.ten}>
                      {searchResult.phuLuc?.[f.id] || '---'}
                    </Descriptions.Item>
                  ))}
                </Descriptions>
              </Card>
            )}
            {searchResult === 'NOT_FOUND' && (
              <div style={{ textAlign: 'center', marginTop: 30, color: 'red' }}>Không tìm thấy văn bằng phù hợp!</div>
            )}
          </TabPane>
        </Tabs>
      </Card>
    </div>
  );
};

export default QuanLyVanBang;