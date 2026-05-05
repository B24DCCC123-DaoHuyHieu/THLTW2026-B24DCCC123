import React from 'react';
import { Row, Col, Card, Statistic, Progress, Tag } from 'antd';
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  UnorderedListOutlined,
  FireOutlined,
} from '@ant-design/icons';
import moment from 'moment';
import { Task, STATUS_LABEL, STATUS_COLOR, PRIORITY_COLOR } from './types';

interface Props {
  tasks: Task[];
}

const Dashboard: React.FC<Props> = ({ tasks }) => {
  const total = tasks.length;
  const done = tasks.filter((t) => t.status === 'done').length;
  const overdue = tasks.filter(
    (t) =>
      t.deadline &&
      moment(t.deadline).isBefore(moment(), 'day') &&
      t.status !== 'done',
  ).length;
  const inProgress = tasks.filter((t) => t.status === 'doing').length;
  const completionRate = total > 0 ? Math.round((done / total) * 100) : 0;

  const recentTasks = [...tasks]
    .sort((a, b) => (a.deadline || '').localeCompare(b.deadline || ''))
    .slice(0, 5);

  const priorityCounts = {
    Cao: tasks.filter((t) => t.priority === 'Cao').length,
    'Trung bình': tasks.filter((t) => t.priority === 'Trung bình').length,
    Thấp: tasks.filter((t) => t.priority === 'Thấp').length,
  };

  return (
    <div>
      {/* Stats row */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card
            style={{
              borderRadius: 12,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              color: '#fff',
            }}
          >
            <Statistic
              title={<span style={{ color: '#e8e0ff', fontWeight: 600 }}>Tổng Task</span>}
              value={total}
              prefix={<UnorderedListOutlined style={{ color: '#fff' }} />}
              valueStyle={{ color: '#fff', fontSize: 36, fontWeight: 700 }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card
            style={{
              borderRadius: 12,
              background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
              border: 'none',
            }}
          >
            <Statistic
              title={<span style={{ color: '#d0fff0', fontWeight: 600 }}>Hoàn thành</span>}
              value={done}
              prefix={<CheckCircleOutlined style={{ color: '#fff' }} />}
              valueStyle={{ color: '#fff', fontSize: 36, fontWeight: 700 }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card
            style={{
              borderRadius: 12,
              background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
              border: 'none',
            }}
          >
            <Statistic
              title={<span style={{ color: '#ffe0e6', fontWeight: 600 }}>Quá hạn</span>}
              value={overdue}
              prefix={<ClockCircleOutlined style={{ color: '#fff' }} />}
              valueStyle={{ color: '#fff', fontSize: 36, fontWeight: 700 }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card
            style={{
              borderRadius: 12,
              background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
              border: 'none',
            }}
          >
            <Statistic
              title={<span style={{ color: '#d0f4ff', fontWeight: 600 }}>Đang làm</span>}
              value={inProgress}
              prefix={<FireOutlined style={{ color: '#fff' }} />}
              valueStyle={{ color: '#fff', fontSize: 36, fontWeight: 700 }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        {/* Completion Progress */}
        <Col xs={24} md={12}>
          <Card
            title="Tiến độ hoàn thành"
            style={{ borderRadius: 12 }}
            headStyle={{ fontWeight: 700 }}
          >
            <div style={{ textAlign: 'center', marginBottom: 12 }}>
              <Progress
                type="circle"
                percent={completionRate}
                strokeColor={{ '0%': '#667eea', '100%': '#764ba2' }}
                width={140}
              />
            </div>
            <Row gutter={8} style={{ marginTop: 16 }}>
              {(['todo', 'doing', 'done'] as const).map((s) => (
                <Col span={8} key={s} style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      background: STATUS_COLOR[s] + '20',
                      borderRadius: 8,
                      padding: '8px 4px',
                    }}
                  >
                    <div style={{ color: STATUS_COLOR[s], fontWeight: 700, fontSize: 20 }}>
                      {tasks.filter((t) => t.status === s).length}
                    </div>
                    <div style={{ fontSize: 12, color: '#666' }}>{STATUS_LABEL[s]}</div>
                  </div>
                </Col>
              ))}
            </Row>
          </Card>
        </Col>

        {/* Priority breakdown */}
        <Col xs={24} md={12}>
          <Card
            title="Phân loại ưu tiên"
            style={{ borderRadius: 12 }}
            headStyle={{ fontWeight: 700 }}
          >
            {Object.entries(priorityCounts).map(([p, count]) => (
              <div key={p} style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <Tag color={PRIORITY_COLOR[p as keyof typeof PRIORITY_COLOR]}>{p}</Tag>
                  <span style={{ fontWeight: 600 }}>{count} task</span>
                </div>
                <Progress
                  percent={total > 0 ? Math.round((count / total) * 100) : 0}
                  strokeColor={PRIORITY_COLOR[p as keyof typeof PRIORITY_COLOR]}
                  showInfo={false}
                />
              </div>
            ))}
          </Card>
        </Col>

        {/* Recent tasks */}
        <Col xs={24}>
          <Card
            title="Task sắp đến hạn"
            style={{ borderRadius: 12 }}
            headStyle={{ fontWeight: 700 }}
          >
            {recentTasks.length === 0 ? (
              <div style={{ textAlign: 'center', color: '#999', padding: 24 }}>
                Chưa có task nào. Hãy thêm task mới!
              </div>
            ) : (
              recentTasks.map((task) => {
                const isOverdue =
                  task.deadline &&
                  moment(task.deadline).isBefore(moment(), 'day') &&
                  task.status !== 'done';
                return (
                  <div
                    key={task.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '10px 0',
                      borderBottom: '1px solid #f0f0f0',
                    }}
                  >
                    <div>
                      <span style={{ fontWeight: 600, marginRight: 8 }}>{task.name}</span>
                      <Tag color={PRIORITY_COLOR[task.priority]}>{task.priority}</Tag>
                      {task.tags?.map((tag) => (
                        <Tag key={tag}>{tag}</Tag>
                      ))}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Tag
                        style={{
                          background: STATUS_COLOR[task.status] + '20',
                          color: STATUS_COLOR[task.status],
                          border: `1px solid ${STATUS_COLOR[task.status]}`,
                        }}
                      >
                        {STATUS_LABEL[task.status]}
                      </Tag>
                      {task.deadline && (
                        <span style={{ color: isOverdue ? '#f5222d' : '#666', fontSize: 13 }}>
                          {isOverdue ? '⚠ ' : ''}
                          {moment(task.deadline).format('DD/MM/YYYY')}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
