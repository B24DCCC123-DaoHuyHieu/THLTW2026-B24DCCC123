import React, { useState } from 'react';
import {
  Card, Tabs, Form, Input, Select, Button, Table,
  Space, Tag, message, Divider, Descriptions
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

  // ===== THÊM FIELD =====
  const onAddConfig = (values: any) => {
    const newField = { id: Date.now().toString(), ...values };
    setCauHinhFields([...cauHinhFields, newField]);
    message.success('Đã thêm trường!');
  };

  // ===== THÊM VĂN BẰNG =====
  const onAddVanBang = (values: any) => {

    const qd = quyetDinhs.find(q => q.id === Number(values.quyetDinhId));
    if (!qd) {
      message.error("Không tìm thấy quyết định!");
      return;
    }

    const indexSo = soVanBangs.findIndex(s => s.id === qd.soVanBangId);
    if (indexSo === -1) {
      message.error("Không tìm thấy sổ!");
      return;
    }

    const newSo = soVanBangs[indexSo].currentSoVaoSo + 1;

    const newSoVanBangs = [...soVanBangs];
    newSoVanBangs[indexSo].currentSoVaoSo = newSo;
    setSoVanBangs(newSoVanBangs);

    const newRecord = {
      ...values,
      id: Date.now(),
      soVaoSo: newSo,
    };

    setDanhSachVanBang([newRecord, ...danhSachVanBang]);

    message.success(`Cấp bằng thành công! Số vào sổ: ${newSo}`);
  };

  // ===== SEARCH =====
  const onSearch = (values: any) => {

    const filled = Object.keys(values).filter(k => values[k]);
    if (filled.length < 2) {
      return message.warning("Nhập ít nhất 2 thông tin!");
    }

    const found = danhSachVanBang.find(vb => {
      return (
        (!values.soHieu || vb.soHieu === values.soHieu) &&
        (!values.msv || vb.msv === values.msv) &&
        (!values.hoTen || vb.hoTen.toLowerCase().includes(values.hoTen.toLowerCase()))
      );
    });

    if (found) {
      setQuyetDinhs(prev =>
        prev.map(q =>
          q.id === Number(found.quyetDinhId)
            ? { ...q, luotTraCuu: q.luotTraCuu + 1 }
            : q
        )
      );
      setSearchResult(found);
    } else {
      setSearchResult('NOT_FOUND');
    }
  };

  return (
    <div style={{ padding: 30, background: '#f5f5f5' }}>
      <Card title="HỆ THỐNG QUẢN LÝ VĂN BẰNG">
        <Tabs defaultActiveKey="1">

          {/* TAB 1 */}
          <TabPane tab="1. Cấu hình" key="1">
            <Form layout="inline" onFinish={onAddConfig}>
              <Form.Item name="ten" rules={[{ required: true }]}>
                <Input placeholder="Tên trường" />
              </Form.Item>
              <Form.Item name="kieu" initialValue="String">
                <Select>
                  <Option value="String">String</Option>
                  <Option value="Number">Number</Option>
                </Select>
              </Form.Item>
              <Button htmlType="submit">Thêm</Button>
            </Form>

            <Table dataSource={cauHinhFields} rowKey="id"
              columns={[
                { title: 'Tên', dataIndex: 'ten' },
                { title: 'Kiểu', dataIndex: 'kieu' }
              ]}
            />
          </TabPane>

  
          <TabPane tab="2. Quyết định" key="2">
            <Table dataSource={quyetDinhs} rowKey="id"
              columns={[
                { title: 'Số', dataIndex: 'soQD' },
                { title: 'Trích yếu', dataIndex: 'trichYeu' },
                { title: 'Lượt tra cứu', dataIndex: 'luotTraCuu' }
              ]}
            />
          </TabPane>

      
          <TabPane tab="3. Cấp bằng" key="3">
            <Form layout="vertical" onFinish={onAddVanBang}>

              <Form.Item name="quyetDinhId" label="Quyết định" rules={[{ required: true }]}>
                <Select>
                  {quyetDinhs.map(q => (
                    <Option key={q.id} value={q.id}>{q.soQD}</Option>
                  ))}
                </Select>
              </Form.Item>

              <Form.Item name="soHieu" label="Số hiệu" rules={[{ required: true }]}>
                <Input />
              </Form.Item>

              <Form.Item name="msv" label="MSV" rules={[{ required: true }]}>
                <Input />
              </Form.Item>

              <Form.Item name="hoTen" label="Họ tên" rules={[{ required: true }]}>
                <Input />
              </Form.Item>

              <Button type="primary" htmlType="submit">Cấp bằng</Button>
            </Form>

         
            <Divider />
            <Table
              dataSource={danhSachVanBang}
              rowKey="id"
              columns={[
                { title: 'Họ tên', dataIndex: 'hoTen' },
                { title: 'MSV', dataIndex: 'msv' },
                { title: 'Số hiệu', dataIndex: 'soHieu' },
                { title: 'Số vào sổ', dataIndex: 'soVaoSo' }
              ]}
            />
          </TabPane>

          {/* TAB 4 */}
          <TabPane tab="4. Tra cứu" key="4">
            <Form layout="inline" onFinish={onSearch}>
              <Form.Item name="soHieu"><Input placeholder="Số hiệu" /></Form.Item>
              <Form.Item name="msv"><Input placeholder="MSV" /></Form.Item>
              <Form.Item name="hoTen"><Input placeholder="Họ tên" /></Form.Item>
              <Button htmlType="submit">Tìm</Button>
            </Form>

            {searchResult && searchResult !== 'NOT_FOUND' && (
              <Descriptions bordered style={{ marginTop: 20 }}>
                <Descriptions.Item label="Tên">{searchResult.hoTen}</Descriptions.Item>
                <Descriptions.Item label="MSV">{searchResult.msv}</Descriptions.Item>
                <Descriptions.Item label="Số vào sổ">{searchResult.soVaoSo}</Descriptions.Item>
              </Descriptions>
            )}

            {searchResult === 'NOT_FOUND' && (
              <div style={{ color: 'red', marginTop: 20 }}>Không tìm thấy</div>
            )}
          </TabPane>

        </Tabs>
      </Card>
    </div>
  );
};

export default QuanLyVanBang;