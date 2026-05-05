import React, { useEffect } from 'react';
import { Modal, Form, Input, DatePicker, Select, Button } from 'antd';
import moment from 'moment';
import { Task } from './types';

interface Props {
  open: boolean;
  editingTask: Task | null;
  onSubmit: (values: any) => void;
  onCancel: () => void;
}

const { Option } = Select;
const { TextArea } = Input;

const TaskForm: React.FC<Props> = ({ open, editingTask, onSubmit, onCancel }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (!open) return;

    setTimeout(() => {
      if (editingTask) {
        form.setFieldsValue({
          ...editingTask,
          deadline: editingTask.deadline ? moment(editingTask.deadline) : null,
        });
      } else {
        form.resetFields();
        form.setFieldsValue({ priority: 'Trung bình', status: 'todo' });
      }
    }, 0);
  }, [open, editingTask]);

  const handleFinish = (values: any) => {
    onSubmit({
      ...values,
      deadline: values.deadline ? values.deadline.format('YYYY-MM-DD') : null,
      tags: values.tags || [],
    });
    form.resetFields();
  };

  return (
    <Modal
      title={
        <span style={{ fontWeight: 700, fontSize: 16 }}>
          {editingTask ? 'Chỉnh sửa Task' : 'Thêm Task mới'}
        </span>
      }
      visible={open}
      onCancel={onCancel}
      footer={null}
      forceRender
      width={520}
      style={{ top: 60 }}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        style={{ marginTop: 8 }}
      >
        <Form.Item
          name="name"
          label="Tên task"
          rules={[{ required: true, message: 'Vui lòng nhập tên task!' }]}
        >
          <Input placeholder="Nhập tên task..." size="large" />
        </Form.Item>

        <Form.Item name="description" label="Mô tả">
          <TextArea
            rows={3}
            placeholder="Mô tả chi tiết về task..."
            style={{ resize: 'none' }}
          />
        </Form.Item>

        <div style={{ display: 'flex', gap: 12 }}>
          <Form.Item
            name="deadline"
            label="Deadline"
            style={{ flex: 1 }}
            rules={[{ required: true, message: 'Vui lòng chọn deadline!' }]}
          >
            <DatePicker
              style={{ width: '100%' }}
              format="DD/MM/YYYY"
              placeholder="Chọn ngày..."
            />
          </Form.Item>

          <Form.Item name="priority" label="Mức độ ưu tiên" style={{ flex: 1 }}>
            <Select placeholder="Chọn mức độ...">
              <Option value="Cao">
                <span style={{ color: '#ff4d4f', fontWeight: 600 }}>Cao</span>
              </Option>
              <Option value="Trung bình">
                <span style={{ color: '#fa8c16', fontWeight: 600 }}>Trung bình</span>
              </Option>
              <Option value="Thấp">
                <span style={{ color: '#52c41a', fontWeight: 600 }}>Thấp</span>
              </Option>
            </Select>
          </Form.Item>
        </div>

        <Form.Item name="status" label="Trạng thái">
          <Select>
            <Option value="todo">Cần làm</Option>
            <Option value="doing">Đang làm</Option>
            <Option value="done"> Hoàn thành</Option>
          </Select>
        </Form.Item>

        <Form.Item name="tags" label="Tags">
          <Select
            mode="tags"
            placeholder="Nhập tag rồi Enter... (VD: Frontend, Gấp)"
            style={{ width: '100%' }}
            tokenSeparators={[',']}
          />
        </Form.Item>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 8 }}>
          <Button onClick={onCancel}>Hủy</Button>
          <Button type="primary" htmlType="submit" style={{ minWidth: 100 }}>
            {editingTask ? 'Cập nhật' : 'Thêm Task'}
          </Button>
        </div>
      </Form>
    </Modal>
  );
};

export default TaskForm;
