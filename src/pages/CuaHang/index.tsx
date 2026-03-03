import {
  Table,
  Button,
  Space,
  Tag,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  message,
} from "antd";
import { useState, useEffect } from "react";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
}

const defaultData: Product[] = [
  { id: 1, name: "Laptop Dell XPS 13", category: "Laptop", price: 25000000, quantity: 15 },
  { id: 2, name: "iPhone 15 Pro Max", category: "Điện thoại", price: 30000000, quantity: 8 },
  { id: 3, name: "Samsung Galaxy S24", category: "Điện thoại", price: 22000000, quantity: 20 },
  { id: 4, name: "iPad Air M2", category: "Máy tính bảng", price: 18000000, quantity: 5 },
  { id: 5, name: "MacBook Air M3", category: "Laptop", price: 28000000, quantity: 12 },
  { id: 6, name: "AirPods Pro 2", category: "Phụ kiện", price: 6000000, quantity: 0 },
  { id: 7, name: "Samsung Galaxy Tab S9", category: "Máy tính bảng", price: 15000000, quantity: 7 },
  { id: 8, name: "Logitech MX Master 3", category: "Phụ kiện", price: 2500000, quantity: 25 },
];

const ProductManager: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [form] = Form.useForm();

  // Load localStorage
  useEffect(() => {
    const saved = localStorage.getItem("products");
    if (saved) {
      setProducts(JSON.parse(saved));
    } else {
      setProducts(defaultData);
    }
  }, []);

  // Save localStorage
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const getStatus = (quantity: number) => {
    if (quantity === 0) return <Tag color="red">Hết hàng</Tag>;
    if (quantity <= 10) return <Tag color="orange">Sắp hết</Tag>;
    return <Tag color="green">Còn hàng</Tag>;
  };

  const handleAddOrUpdate = (values: any) => {
    if (editingProduct) {
      const updated = products.map((p) =>
        p.id === editingProduct.id ? { ...editingProduct, ...values } : p
      );
      setProducts(updated);
      message.success("Cập nhật sản phẩm thành công!");
    } else {
      const newProduct: Product = {
        id: Date.now(),
        ...values,
      };
      setProducts([...products, newProduct]);
      message.success("Thêm sản phẩm thành công!");
    }

    form.resetFields();
    setEditingProduct(null);
    setIsModalOpen(false);
  };

  const handleEdit = (record: Product) => {
    setEditingProduct(record);
    form.setFieldsValue(record);
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    Modal.confirm({
      title: "Bạn có chắc muốn xóa sản phẩm này?",
      okText: "Xóa",
      cancelText: "Hủy",
      okType: "danger",
      onOk: () => {
        const newData = products.filter((p) => p.id !== id);
        setProducts(newData);
        message.success("Xóa sản phẩm thành công!");
      },
    });
  };

  const columns = [
    {
      title: "STT",
      render: (_: any, __: any, index: number) => index + 1,
    },
    {
      title: "Tên sản phẩm",
      dataIndex: "name",
      sorter: (a: Product, b: Product) =>
        a.name.localeCompare(b.name),
    },
    {
      title: "Danh mục",
      dataIndex: "category",
    },
    {
      title: "Giá",
      dataIndex: "price",
      sorter: (a: Product, b: Product) => a.price - b.price,
      render: (price: number) =>
        price.toLocaleString("vi-VN") + " đ",
    },
    {
      title: "Số lượng tồn kho",
      dataIndex: "quantity",
      sorter: (a: Product, b: Product) => a.quantity - b.quantity,
    },
    {
      title: "Trạng thái",
      render: (_: any, record: Product) =>
        getStatus(record.quantity),
    },
    {
      title: "Thao tác",
      render: (_: any, record: Product) => (
        <Space>
          <Button type="primary" onClick={() => handleEdit(record)}>
            Sửa
          </Button>

          <Button
            danger
            onClick={() => handleDelete(record.id)}
          >
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      <Button
        type="primary"
        style={{ marginBottom: 16 }}
        onClick={() => {
          setEditingProduct(null);
          form.resetFields();
          setIsModalOpen(true);
        }}
      >
        Thêm sản phẩm
      </Button>

      <Table
        rowKey="id"
        dataSource={products}
        columns={columns}
        pagination={{ pageSize: 5 }}
      />

      <Modal
        title={editingProduct ? "Sửa sản phẩm" : "Thêm sản phẩm"}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onOk={() => form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={handleAddOrUpdate}>
          <Form.Item
            name="name"
            label="Tên sản phẩm"
            rules={[{ required: true, message: "Vui lòng nhập tên sản phẩm" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="category"
            label="Danh mục"
            rules={[{ required: true, message: "Vui lòng chọn danh mục" }]}
          >
            <Select
              options={[
                { value: "Laptop", label: "Laptop" },
                { value: "Điện thoại", label: "Điện thoại" },
                { value: "Máy tính bảng", label: "Máy tính bảng" },
                { value: "Phụ kiện", label: "Phụ kiện" },
              ]}
            />
          </Form.Item>

          <Form.Item
            name="price"
            label="Giá"
            rules={[{ required: true, message: "Vui lòng nhập giá" }]}
          >
            <InputNumber style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            name="quantity"
            label="Số lượng"
            rules={[{ required: true, message: "Vui lòng nhập số lượng" }]}
          >
            <InputNumber style={{ width: "100%" }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ProductManager;