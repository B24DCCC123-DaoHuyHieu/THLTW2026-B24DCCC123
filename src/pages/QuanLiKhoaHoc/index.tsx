import React, { useState } from 'react';
import {Table, Button, Modal, Form, Input, Select,InputNumber, Space, message, Popconfirm, Tag, Card, Row, Col} from 'antd';
import { PlusOutlined, SearchOutlined } from '@ant-design/icons';

interface Course {
  id: number;
  name: string;
  teacher: string;
  count: number;
  status: string;
  description: string;
}

const CourseManagement: React.FC = () => {
  const [form] = Form.useForm();

  const [courses, setCourses] = useState<Course[]>([

  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [searchText, setSearchText] = useState('');


  const showModal = () => {
    setEditingId(null);
    form.resetFields();
    setIsModalOpen(true);
  };


  const handleFinish = (values: any) => {
    const isDuplicate = courses.some(
      c => c.name === values.name && c.id !== editingId
    );

    if (isDuplicate) {
      return message.error('Tên khóa học đã tồn tại!');
    }

    if (editingId) {
      setCourses(
        courses.map(c =>
          c.id === editingId ? { ...c, ...values } : c
        )
      );
      message.success('Cập nhật thành công');
    } else {
      setCourses([
        ...courses,
        { ...values, id: Date.now() }
      ]);
      message.success('Thêm mới thành công');
    }

    setIsModalOpen(false);
  };

  const confirmDelete = (record: Course) => {
    if (record.count > 0) {
      return message.error('Không được xóa khóa học có học viên!');
    }

    setCourses(courses.filter(c => c.id !== record.id));
    message.success('Đã xóa');
  };


  const filteredData = courses.filter(c =>
    c.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <Card title="QUẢN LÝ KHÓA HỌC ONLINE" 
    style={{
        fontWeight: 'bold',
        textAlign: 'center',
         margin: 20 }}>
      <Row gutter={16} style={{ marginBottom: 20 }}>
        <Col span={18}>
          <Input
            prefix={<SearchOutlined />}
            placeholder="Tìm theo tên..."
            onChange={e => setSearchText(e.target.value)}
          />
        </Col>

        <Col span={6}>
          <Button
            type="primary"
            block
            icon={<PlusOutlined />}
            onClick={showModal}
          >
            Thêm mới
          </Button>
        </Col>
      </Row>

      <Table
        dataSource={filteredData}
        rowKey="id"
        columns={[
          { title: 'ID', dataIndex: 'id', align: 'center'  },
          { title: 'Tên khóa học', dataIndex: 'name',  align: 'center'},
          { title: 'Giảng viên', dataIndex: 'teacher',  align: 'center' },
          {
            title: 'Số lượng',
            dataIndex: 'count', align: 'center',
            sorter: (a, b) => a.count - b.count
          },
          {
            title: 'Trạng thái',
            dataIndex: 'status', align: 'center',
            render: (s: string) => <Tag color="blue">{s}</Tag>
          },
          {
            title: 'Thao tác',
             align: 'center', 
            render: (_: any, record: Course) => (
              <Space>
                <Button
                  type="primary"
                  onClick={() => {
                    setEditingId(record.id);
                    form.setFieldsValue(record);
                    setIsModalOpen(true);
                  }}
                >
                  Sửa
                </Button>

                <Popconfirm
                  title="Xóa?"
                  onConfirm={() => confirmDelete(record)}
                >
                  <Button type="primary" danger>
                    Xóa
                  </Button>
                </Popconfirm>
              </Space>
            )
          }
        ]}
      />
      <Modal
        title={editingId ? "Sửa khóa học" : "Thêm mới khóa học"}
        visible={isModalOpen}  
        onCancel={() => setIsModalOpen(false)}
        onOk={() => form.submit()}
        destroyOnClose
      >
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item
            name="name"
            label="Tên khóa học"
            rules={[{ required: true, max: 100 }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="teacher"
            label="Giảng viên"
            rules={[{ required: true }]}
          >
            <Select
              options={[
                { value: 'Nguyễn Văn Cường', label: 'Nguyễn Văn Cường' },
                { value: 'Phạm Anh Duy', label: 'Phạm Anh Duy' },
                { value: 'Trần Thị Dương', label: 'Trần Thị Dương' },
                { value: 'Lê Thùy Dương', label: 'Lê Thùy Dương' },
                { value: 'Nguyễn Mạnh Dũng', label: 'Nguyễn Mạnh Dũng' },

              ]}
            />
          </Form.Item>

          <Form.Item name="count" label="Số lượng" initialValue={0}>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="status"
            label="Trạng thái"
            rules={[{ required: true }]}
          >
            <Select
              options={[
                { value: 'Đang mở', label: 'Đang mở' },
                { value: 'Tạm dừng', label: 'Tạm dừng' },
                { value: 'Kết thúc', label: 'Kết Thúc' }

              ]}
            />
          </Form.Item>

          <Form.Item name="description" label="Mô tả">
            <Input.TextArea />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default CourseManagement;