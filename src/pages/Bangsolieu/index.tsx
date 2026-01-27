import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, message, Popconfirm } from 'antd';

const initialData = [
    { id: 1, name: 'Laptop Dell XPS 13', price: 25000000, quantity: 10 },
    { id: 2, name: 'iPhone 15 Pro Max', price: 30000000, quantity: 15 },
    { id: 3, name: 'Samsung Galaxy S24', price: 22000000, quantity: 20 },
    { id: 4, name: 'iPad Air M2', price: 18000000, quantity: 12 },
    { id: 5, name: 'MacBook Air M3', price: 28000000, quantity: 8 },
];

const ProductPage: React.FC = () => {
    const [products, setProducts] = useState(initialData);
    const [visible, setVisible] = useState(false);
    const [search, setSearch] = useState('');
    const [form] = Form.useForm();

    const handleAdd = (values: any) => {
        const newProduct = {
            id: Date.now(),
            ...values,
        };
        setProducts([...products, newProduct]);
        message.success('Thêm sản phẩm thành công');
        setVisible(false);
        form.resetFields();
    };

    const handleDelete = (id: number) => {
        setProducts(products.filter(p => p.id !== id));
        message.success('Xóa sản phẩm thành công');
    };

    const filteredData = products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()),
    );

    const columns = [
        {
            title: 'STT',
            render: (_: any, __: any, index: number) => index + 1,
        },
        {
            title: 'Tên sản phẩm',
            dataIndex: 'name',
        },
        {
            title: 'Giá',
            dataIndex: 'price',
            render: (value: number) => value.toLocaleString('vi-VN') + ' đ',
        },
        {
            title: 'Số lượng',
            dataIndex: 'quantity',
        },
        {
            title: 'Thao tác',
            render: (_: any, record: any) => (
                <Popconfirm
                    title="Bạn có chắc muốn xóa?"
                    onConfirm={() => handleDelete(record.id)}
                >
                    <Button danger>Xóa</Button>
                </Popconfirm>
            ),
        },
    ];

    return (
        <div style={{ padding: 24 }}>
            <h2>Quản lý sản phẩm</h2>

            <Input.Search
                placeholder="Tìm kiếm theo tên sản phẩm"
                style={{ width: 300, marginBottom: 16 }}
                allowClear
                onChange={e => setSearch(e.target.value)}
            />

            <div style={{ marginBottom: 16 }}>
                <Button type="primary" onClick={() => setVisible(true)}>
                    Thêm sản phẩm
                </Button>
            </div>

            <Table
                rowKey="id"
                columns={columns}
                dataSource={filteredData}
                pagination={false}
            />

            <Modal
                title="Thêm sản phẩm"
                open={visible}
                onCancel={() => setVisible(false)}
                onOk={() => form.submit()}
            >
                <Form form={form} layout="vertical" onFinish={handleAdd}>
                    <Form.Item
                        label="Tên sản phẩm"
                        name="name"
                        rules={[{ required: true, message: 'Vui lòng nhập tên sản phẩm' }]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        label="Giá"
                        name="price"
                        rules={[{ required: true, message: 'Vui lòng nhập giá' }]}
                    >
                        <InputNumber min={1} style={{ width: '100%' }} />
                    </Form.Item>

                    <Form.Item
                        label="Số lượng"
                        name="quantity"
                        rules={[{ required: true, message: 'Vui lòng nhập số lượng' }]}
                    >
                        <InputNumber min={1} style={{ width: '100%' }} />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default ProductPage;
