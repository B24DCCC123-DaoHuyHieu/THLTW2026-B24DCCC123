import React, { useState } from 'react';
import { Table, Button, Space, Tag, Popconfirm, message } from 'antd';
import ProductModal from './ProductModal';

const initData = [
  { id: 1, name: 'Laptop Dell XPS 13', category: 'Laptop', price: 25000000, quantity: 15 },
  { id: 2, name: 'iPhone 15 Pro Max', category: 'Điện thoại', price: 30000000, quantity: 8 },
];

const statusTag = (q: number) => {
  if (q === 0) return <Tag color="red">Hết hàng</Tag>;
  if (q <= 10) return <Tag color="orange">Sắp hết</Tag>;
  return <Tag color="green">Còn hàng</Tag>;
};

const ProductTable = () => {
  const [data, setData] = useState(initData);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);

  const handleAdd = (values: any) => {
    setData([...data, { ...values, id: Date.now() }]);
    setOpen(false);
    message.success('Thêm sản phẩm thành công');
  };

  const handleEdit = (values: any) => {
    setData(data.map(item => item.id === editing.id ? { ...item, ...values } : item));
    setEditing(null);
    setOpen(false);
    message.success('Cập nhật thành công');
  };

  const handleDelete = (id: number) => {
    setData(data.filter(item => item.id !== id));
    message.success('Xóa thành công');
  };

  const columns = [
    { title: 'STT', render: (_: any, __: any, i: number) => i + 1 },
    { title: 'Tên sản phẩm', dataIndex: 'name' },
    { title: 'Danh mục', dataIndex: 'category' },
    { title: 'Giá', dataIndex: 'price', render: (v: number) => v.toLocaleString() + ' ₫' },
    { title: 'Tồn kho', dataIndex: 'quantity' },
    { title: 'Trạng thái', render: (_: any, r: any) => statusTag(r.quantity) },
    {
      title: 'Thao tác',
      render: (_: any, r: any) => (
        <Space>
          <Button onClick={() => { setEditing(r); setOpen(true); }}>Sửa</Button>
          <Popconfirm title="Xóa sản phẩm?" onConfirm={() => handleDelete(r.id)}>
            <Button danger>Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Button type="primary" style={{ marginBottom: 16 }} onClick={() => setOpen(true)}>
        Thêm sản phẩm
      </Button>

      <Table rowKey="id" columns={columns} dataSource={data} pagination={{ pageSize: 5 }} />

      <ProductModal
        open={open}
        initialValues={editing}
        onCancel={() => { setOpen(false); setEditing(null); }}
        onSubmit={editing ? handleEdit : handleAdd}
      />
    </>
  );
};

export default ProductTable;
