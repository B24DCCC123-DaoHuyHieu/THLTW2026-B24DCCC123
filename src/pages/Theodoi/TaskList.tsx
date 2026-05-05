import React, { useState } from 'react';
import { Table, Input, Select, Tag, Button, Popconfirm, Space, Tooltip } from 'antd';
import { SearchOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import moment from 'moment';
import { Task, TaskStatus, STATUS_LABEL, STATUS_COLOR, PRIORITY_COLOR } from './types';

interface Props {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

const { Option } = Select;

const TaskList: React.FC<Props> = ({ tasks, onEdit, onDelete }) => {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filtered = tasks
    .filter((t) => (filterStatus === 'all' ? true : t.status === filterStatus))
    .filter((t) => t.name?.toLowerCase().includes(search.toLowerCase()));

  const columns = [
    {
      title: 'Tên Task',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: Task) => (
        <div>
          <div style={{ fontWeight: 600 }}>{name}</div>
          {record.description && (
            <div style={{ fontSize: 12, color: '#888' }}>{record.description}</div>
          )}
        </div>
      ),
    },
    {
      title: 'Ưu tiên',
      dataIndex: 'priority',
      key: 'priority',
      width: 110,
      filters: [
        { text: 'Cao', value: 'Cao' },
        { text: 'Trung bình', value: 'Trung bình' },
        { text: 'Thấp', value: 'Thấp' },
      ],
      onFilter: (value: any, record: Task) => record.priority === value,
      render: (p: string) => (
        <Tag color={PRIORITY_COLOR[p as keyof typeof PRIORITY_COLOR]}>{p}</Tag>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: 130,
      render: (s: TaskStatus) => (
        <Tag
          style={{
            background: STATUS_COLOR[s] + '20',
            color: STATUS_COLOR[s],
            border: `1px solid ${STATUS_COLOR[s]}`,
            fontWeight: 600,
          }}
        >
          {STATUS_LABEL[s]}
        </Tag>
      ),
    },
    {
      title: 'Deadline',
      dataIndex: 'deadline',
      key: 'deadline',
      width: 140,
      sorter: (a: Task, b: Task) =>
        (a.deadline || '').localeCompare(b.deadline || ''),
      render: (d: string, record: Task) => {
        if (!d) return <span style={{ color: '#bbb' }}>—</span>;
        const isOverdue =
          moment(d).isBefore(moment(), 'day') && record.status !== 'done';
        return (
          <span style={{ color: isOverdue ? '#ff4d4f' : '#555', fontWeight: isOverdue ? 600 : 400 }}>
            {isOverdue && '⚠ '}
            {moment(d).format('DD/MM/YYYY')}
          </span>
        );
      },
    },
    {
      title: 'Tags',
      dataIndex: 'tags',
      key: 'tags',
      render: (tags: string[]) =>
        tags?.length ? tags.map((tag) => <Tag key={tag}>{tag}</Tag>) : '—',
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 100,
      render: (_: any, record: Task) => (
        <Space>
          <Tooltip title="Chỉnh sửa">
            <Button
              type="primary"
              ghost
              size="small"
              icon={<EditOutlined />}
              onClick={() => onEdit(record)}
            />
          </Tooltip>
          <Popconfirm
            title="Xóa task này?"
            onConfirm={() => onDelete(record.id)}
            okText="Xóa"
            cancelText="Hủy"
          >
            <Tooltip title="Xóa">
              <Button danger size="small" icon={<DeleteOutlined />} />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      {/* Filter bar */}
      <div
        style={{
          display: 'flex',
          gap: 12,
          marginBottom: 16,
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        <Input
          placeholder="Tìm kiếm theo tên..."
          prefix={<SearchOutlined style={{ color: '#bbb' }} />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 260, borderRadius: 8 }}
          allowClear
        />
        <Select
          value={filterStatus}
          onChange={setFilterStatus}
          style={{ width: 160 }}
        >
          <Option value="all">Tất cả trạng thái</Option>
          <Option value="todo">Cần làm</Option>
          <Option value="doing">Đang làm</Option>
          <Option value="done">Hoàn thành</Option>
        </Select>
        <span style={{ color: '#888', fontSize: 13 }}>
          Hiển thị <b>{filtered.length}</b> / {tasks.length} task
        </span>
      </div>

      <Table
        dataSource={filtered}
        columns={columns}
        rowKey="id"
        pagination={{ pageSize: 8, showSizeChanger: false }}
        rowClassName={(record) => {
          const isOverdue =
            record.deadline &&
            moment(record.deadline).isBefore(moment(), 'day') &&
            record.status !== 'done';
          return isOverdue ? 'overdue-row' : '';
        }}
        style={{ borderRadius: 10, overflow: 'hidden' }}
      />

      <style>{`
        .overdue-row { background: #fff2f0 !important; }
        .overdue-row:hover td { background: #ffe7e5 !important; }
      `}</style>
    </div>
  );
};

export default TaskList;
