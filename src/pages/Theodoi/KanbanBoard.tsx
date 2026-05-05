import React from 'react';
import { Card, Tag, Button, Popconfirm, Tooltip } from 'antd';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { EditOutlined, DeleteOutlined, CalendarOutlined } from '@ant-design/icons';
import moment from 'moment';
import { Task, STATUS_LIST, STATUS_LABEL, STATUS_COLOR, PRIORITY_COLOR } from './types';

interface Props {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onDragEnd: (result: DropResult) => void;
}

const columnBg: Record<string, string> = {
  todo: '#f0f5ff',
  doing: '#fffbe6',
  done: '#f6ffed',
};

const KanbanBoard: React.FC<Props> = ({ tasks, onEdit, onDelete, onDragEnd }) => {
  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
        {STATUS_LIST.map((status) => {
          const columnTasks = tasks.filter((t) => t.status === status);
          return (
            <div key={status} style={{ flex: 1, minWidth: 0 }}>
              {/* Column header */}
              <div
                style={{
                  background: STATUS_COLOR[status],
                  color: '#fff',
                  borderRadius: '10px 10px 0 0',
                  padding: '10px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontWeight: 700,
                  fontSize: 15,
                }}
              >
                <span>{STATUS_LABEL[status]}</span>
                <span
                  style={{
                    background: 'rgba(255,255,255,0.3)',
                    borderRadius: 20,
                    padding: '2px 10px',
                    fontSize: 13,
                  }}
                >
                  {columnTasks.length}
                </span>
              </div>

              {/* Droppable column */}
              <Droppable droppableId={status}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    style={{
                      background: snapshot.isDraggingOver
                        ? STATUS_COLOR[status] + '30'
                        : columnBg[status],
                      borderRadius: '0 0 10px 10px',
                      minHeight: 400,
                      padding: 12,
                      transition: 'background 0.2s',
                    }}
                  >
                    {columnTasks.map((task, index) => {
                      const isOverdue =
                        task.deadline &&
                        moment(task.deadline).isBefore(moment(), 'day') &&
                        task.status !== 'done';

                      return (
                        <Draggable key={task.id} draggableId={task.id} index={index}>
                          {(prov, snap) => (
                            <div
                              ref={prov.innerRef}
                              {...prov.draggableProps}
                              {...prov.dragHandleProps}
                              style={{
                                ...prov.draggableProps.style,
                                marginBottom: 10,
                              }}
                            >
                              <Card
                                size="small"
                                style={{
                                  borderRadius: 10,
                                  boxShadow: snap.isDragging
                                    ? '0 8px 24px rgba(0,0,0,0.18)'
                                    : '0 2px 8px rgba(0,0,0,0.08)',
                                  border: isOverdue
                                    ? '1.5px solid #ff4d4f'
                                    : '1.5px solid transparent',
                                  cursor: 'grab',
                                  transition: 'box-shadow 0.2s',
                                }}
                                bodyStyle={{ padding: '10px 12px' }}
                              >
                                {/* Task name */}
                                <div
                                  style={{
                                    fontWeight: 700,
                                    fontSize: 14,
                                    marginBottom: 6,
                                    color: '#222',
                                  }}
                                >
                                  {task.name}
                                </div>

                                {/* Description */}
                                {task.description && (
                                  <div
                                    style={{
                                      fontSize: 12,
                                      color: '#888',
                                      marginBottom: 6,
                                      whiteSpace: 'nowrap',
                                      overflow: 'hidden',
                                      textOverflow: 'ellipsis',
                                    }}
                                  >
                                    {task.description}
                                  </div>
                                )}

                                {/* Tags */}
                                <div style={{ marginBottom: 6 }}>
                                  <Tag color={PRIORITY_COLOR[task.priority]}>{task.priority}</Tag>
                                  {task.tags?.map((tag) => (
                                    <Tag key={tag} style={{ fontSize: 11 }}>
                                      {tag}
                                    </Tag>
                                  ))}
                                </div>

                                {/* Deadline + actions */}
                                <div
                                  style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    marginTop: 4,
                                  }}
                                >
                                  {task.deadline ? (
                                    <span
                                      style={{
                                        fontSize: 12,
                                        color: isOverdue ? '#ff4d4f' : '#888',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 4,
                                      }}
                                    >
                                      <CalendarOutlined />
                                      {moment(task.deadline).format('DD/MM/YYYY')}
                                      {isOverdue && ' ⚠'}
                                    </span>
                                  ) : (
                                    <span />
                                  )}

                                  <div style={{ display: 'flex', gap: 4 }}>
                                    <Tooltip title="Chỉnh sửa">
                                      <Button
                                        type="text"
                                        size="small"
                                        icon={<EditOutlined />}
                                        onClick={() => onEdit(task)}
                                        style={{ color: '#1890ff' }}
                                      />
                                    </Tooltip>
                                    <Popconfirm
                                      title="Xóa task này?"
                                      onConfirm={() => onDelete(task.id)}
                                      okText="Xóa"
                                      cancelText="Hủy"
                                    >
                                      <Tooltip title="Xóa">
                                        <Button
                                          type="text"
                                          size="small"
                                          icon={<DeleteOutlined />}
                                          style={{ color: '#ff4d4f' }}
                                        />
                                      </Tooltip>
                                    </Popconfirm>
                                  </div>
                                </div>
                              </Card>
                            </div>
                          )}
                        </Draggable>
                      );
                    })}
                    {provided.placeholder}

                    {columnTasks.length === 0 && (
                      <div
                        style={{
                          textAlign: 'center',
                          color: '#bbb',
                          padding: '40px 0',
                          fontSize: 13,
                        }}
                      >
                        Kéo task vào đây
                      </div>
                    )}
                  </div>
                )}
              </Droppable>
            </div>
          );
        })}
      </div>
    </DragDropContext>
  );
};

export default KanbanBoard;
