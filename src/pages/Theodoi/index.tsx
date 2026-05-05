import React, { useState, useEffect } from 'react';
import { Button, message, Tabs, Typography, Badge } from 'antd';
import { PlusOutlined, DashboardOutlined, AppstoreOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { DropResult } from 'react-beautiful-dnd';
import moment from 'moment';

import { Task, STORAGE_KEY } from './types';
import Dashboard from './Dashboard';
import KanbanBoard from './KanbanBoard';
import TaskList from './TaskList';
import TaskForm from './TaskForm';

const genId = () => `task_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

const { Title } = Typography;
const { TabPane } = Tabs;

const TheodoiPage: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Load from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setTasks(JSON.parse(raw));
    } catch {
      message.error('Lỗi khi đọc dữ liệu!');
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const openAdd = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const openEdit = (task: Task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleSubmit = (values: any) => {
    if (editingTask) {
      setTasks((prev) =>
        prev.map((t) => (t.id === editingTask.id ? { ...t, ...values } : t)),
      );
      message.success('Cập nhật task thành công!');
    } else {
      const newTask: Task = {
        id: genId(),
        status: values.status || 'todo',
        priority: values.priority || 'Trung bình',
        tags: [],
        ...values,
      };
      setTasks((prev) => [...prev, newTask]);
      message.success('Thêm task thành công!');
    }
    setModalOpen(false);
    setEditingTask(null);
  };

  const handleDelete = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    message.info('Đã xóa task!');
  };

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const { draggableId, destination } = result;
    setTasks((prev) =>
      prev.map((t) =>
        t.id === draggableId ? { ...t, status: destination.droppableId as any } : t,
      ),
    );
  };

  const overdueCount = tasks.filter(
    (t) =>
      t.deadline &&
      moment(t.deadline).isBefore(moment(), 'day') &&
      t.status !== 'done',
  ).length;

  return (
    <div style={{ padding: '0 4px' }}>
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 20,
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div>
          <Title level={3} style={{ margin: 0, color: '#1a1a2e' }}>
             Theo Dõi Công Việc
          </Title>
          <span style={{ color: '#888', fontSize: 13 }}>
            Quản lý và theo dõi công việc cá nhân của bạn
          </span>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          size="large"
          onClick={openAdd}
          style={{
            borderRadius: 8,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            fontWeight: 600,
            boxShadow: '0 4px 12px rgba(102,126,234,0.4)',
          }}
        >
          Thêm Task
        </Button>
      </div>

      {/* Tabs */}
      <Tabs
        defaultActiveKey="dashboard"
        size="large"
        style={{ background: '#fff', borderRadius: 12, padding: '0 16px' }}
      >
        <TabPane
          tab={
            <span>
              <DashboardOutlined /> Dashboard
            </span>
          }
          key="dashboard"
        >
          <div style={{ padding: '16px 0' }}>
            <Dashboard tasks={tasks} />
          </div>
        </TabPane>

        <TabPane
          tab={
            <span>
              <AppstoreOutlined /> Kanban Board
            </span>
          }
          key="kanban"
        >
          <div style={{ padding: '16px 0' }}>
            <KanbanBoard
              tasks={tasks}
              onEdit={openEdit}
              onDelete={handleDelete}
              onDragEnd={handleDragEnd}
            />
          </div>
        </TabPane>

        <TabPane
          tab={
            <span>
              <UnorderedListOutlined /> Danh sách Task{' '}
              {overdueCount > 0 && (
                <Badge count={overdueCount} style={{ marginLeft: 4 }} />
              )}
            </span>
          }
          key="list"
        >
          <div style={{ padding: '16px 0' }}>
            <TaskList tasks={tasks} onEdit={openEdit} onDelete={handleDelete} />
          </div>
        </TabPane>
      </Tabs>

      {/* Form Modal */}
      <TaskForm
        open={modalOpen}
        editingTask={editingTask}
        onSubmit={handleSubmit}
        onCancel={() => {
          setModalOpen(false);
          setEditingTask(null);
        }}
      />
    </div>
  );
};

export default TheodoiPage;