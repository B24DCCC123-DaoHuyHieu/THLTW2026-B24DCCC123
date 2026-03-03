import React, { useState, useEffect } from "react";
import { Layout, Menu, Card, Button, Input, Table, InputNumber, Select, message, Tag } from "antd";

const { Header, Content } = Layout;
const { Option } = Select;

export default function App() {
  const [menu, setMenu] = useState("subject");

  const [subjects, setSubjects] = useState<any[]>([]);
  const [studies, setStudies] = useState<any[]>([]);
  const [goals, setGoals] = useState<any[]>([]);

  const [name, setName] = useState("");
  const [subjectId, setSubjectId] = useState<number | undefined>();
  const [duration, setDuration] = useState<number>(1);
  const [target, setTarget] = useState<number>(1);

 
  useEffect(() => {
    setSubjects(JSON.parse(localStorage.getItem("subjects") || "[]"));
    setStudies(JSON.parse(localStorage.getItem("studies") || "[]"));
    setGoals(JSON.parse(localStorage.getItem("goals") || "[]"));
  }, []);

  useEffect(() => {
    localStorage.setItem("subjects", JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem("studies", JSON.stringify(studies));
  }, [studies]);

  useEffect(() => {
    localStorage.setItem("goals", JSON.stringify(goals));
  }, [goals]);


  const addSubject = () => {
    if (!name) return message.error("Nhập tên môn");
    setSubjects([...subjects, { id: Date.now(), name }]);
    setName("");
    message.success("Đã thêm môn");
  };

  const subjectColumns = [
    { title: "Tên môn",dataIndex: "name",align:"center", },
    {
      title: "Xóa",
      align:"center",
      render: (r: any) => (
        <Button danger onClick={() => setSubjects(subjects.filter(s => s.id !== r.id))}>
          Xóa
        </Button>
      )
    }
  ];

 
  const addStudy = () => {
    if (!subjectId) return message.error("Chọn môn");
    setStudies([...studies, { id: Date.now(), subjectId, duration }]);
    message.success("Đã thêm giờ học");
  };

  const studyColumns = [
    {
      title: "Môn",
      render: (r: any) => subjects.find(s => s.id === r.subjectId)?.name
    },
    { title: "Giờ học", align:"center",dataIndex: "duration" }
  ];

 
  const addGoal = () => {
    if (!subjectId) return message.error("Chọn môn");
    setGoals([...goals, { subjectId, target }]);
    message.success("Đã đặt mục tiêu");
  };

  const totalHours = (id: number) =>
    studies.filter(s => s.subjectId === id).reduce((a, b) => a + b.duration, 0);

  const goalColumns = [
    {
      title: "Môn",
      render: (r: any) => subjects.find(s => s.id === r.subjectId)?.name
    },
    { title: "Mục tiêu", dataIndex: "target",align:"center", },
    {
      title: "Đã học", align:"center",
      render: (r: any) => totalHours(r.subjectId)
    },
    {
      title: "Trạng thái", align:"center",
      render: (r: any) =>
        totalHours(r.subjectId) >= r.target ? (
          <Tag color="green">Đạt</Tag>
        ) : (
          <Tag color="red">Chưa đạt</Tag>
        )
    }
  ];


  return (
    <Layout>
      <Header>
        <Menu theme="dark" mode="horizontal" onClick={e => setMenu(e.key)} selectedKeys={[menu]}>
          <Menu.Item key="subject">Môn học</Menu.Item>
          <Menu.Item key="study">Giờ học</Menu.Item>
          <Menu.Item key="goal">Mục tiêu</Menu.Item>
        </Menu>
      </Header>

      <Content style={{ padding: 30 }}>
        <Card>

          {menu === "subject" && (
            <>
              <Input
                placeholder="Tên môn"
                value={name}
                onChange={e => setName(e.target.value)}
                style={{ width: 200, marginRight: 10 }}
              />
              <Button type="primary" onClick={addSubject}>Thêm</Button>

              <Table rowKey="id" columns={subjectColumns} dataSource={subjects} style={{ marginTop: 20 }} />
            </>
          )}

          {menu === "study" && (
            <>
              <Select
                placeholder="Chọn môn"
                style={{ width: 200, marginRight: 10 }}
                onChange={setSubjectId}
              >
                {subjects.map(s => (
                  <Option key={s.id} value={s.id}>{s.name}</Option>
                ))}
              </Select>

              <InputNumber min={1} value={duration} onChange={v => setDuration(v || 1)} />

              <Button type="primary" onClick={addStudy} style={{ marginLeft: 10 }}>
                Thêm giờ
              </Button>

              <Table rowKey="id" columns={studyColumns} dataSource={studies} style={{ marginTop: 20 }} />
            </>
          )}

          {menu === "goal" && (
            <>
              <Select
                placeholder="Chọn môn"
                style={{ width: 200, marginRight: 10 }}
                onChange={setSubjectId}
              >
                {subjects.map(s => (
                  <Option key={s.id} value={s.id}>{s.name}</Option>
                ))}
              </Select>

              <InputNumber min={1} value={target} onChange={v => setTarget(v || 1)} />

              <Button type="primary" onClick={addGoal} style={{ marginLeft: 10 }}>
                Đặt mục tiêu
              </Button>

              <Table rowKey="subjectId" columns={goalColumns} dataSource={goals} style={{ marginTop: 20 }} />
            </>
          )}

        </Card>
      </Content>
    </Layout>
  );
}