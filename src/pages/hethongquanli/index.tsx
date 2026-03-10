import { Button, Card, Input, Table, Row, Col, Select, Space } from "antd";
import { useState } from "react";

type Difficulty = "Dễ" | "Trung bình" | "Khó" | "Rất khó";

interface Subject {
  code: string;
  name: string;
  credits: number;
}

interface Question {
  id: string;
  subjectCode: string;
  content: string;
  difficulty: Difficulty;
  block: string;
}

interface Exam {
  id: string;
  subjectCode: string;
  questions: Question[];
}

export default function ExamSystem() {

  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [exams, setExams] = useState<Exam[]>([]);

  const [subjectCode, setSubjectCode] = useState("");
  const [subjectName, setSubjectName] = useState("");
  const [credits, setCredits] = useState(0);

  const [qSubject, setQSubject] = useState("");
  const [qContent, setQContent] = useState("");
  const [qDifficulty, setQDifficulty] = useState<Difficulty>("Dễ");
  const [qBlock, setQBlock] = useState("");

  const [searchSubject, setSearchSubject] = useState("");
  const [searchDifficulty, setSearchDifficulty] = useState("");

  const [easyCount, setEasyCount] = useState(0);
  const [mediumCount, setMediumCount] = useState(0);
  const [hardCount, setHardCount] = useState(0);

  const addSubject = () => {
    const s: Subject = {
      code: subjectCode,
      name: subjectName,
      credits,
    };
    setSubjects([...subjects, s]);
  };

  const addQuestion = () => {
    const q: Question = {
      id: Date.now().toString(),
      subjectCode: qSubject,
      content: qContent,
      difficulty: qDifficulty,
      block: qBlock,
    };

    setQuestions([...questions, q]);
  };

  const filteredQuestions = questions.filter((q) => {
    return (
      (searchSubject === "" || q.subjectCode === searchSubject) &&
      (searchDifficulty === "" || q.difficulty === searchDifficulty)
    );
  });

  const randomPick = (arr: Question[], n: number) => {
    return arr.sort(() => 0.5 - Math.random()).slice(0, n);
  };

  const createExam = () => {
    const easy = questions.filter(
      (q) => q.subjectCode === searchSubject && q.difficulty === "Dễ"
    );

    const medium = questions.filter(
      (q) => q.subjectCode === searchSubject && q.difficulty === "Trung bình"
    );

    const hard = questions.filter(
      (q) => q.subjectCode === searchSubject && q.difficulty === "Khó"
    );

    if (
      easy.length < easyCount ||
      medium.length < mediumCount ||
      hard.length < hardCount
    ) {
      alert("Không đủ câu hỏi!");
      return;
    }

    const selected = [
      ...randomPick(easy, easyCount),
      ...randomPick(medium, mediumCount),
      ...randomPick(hard, hardCount),
    ];

    const exam: Exam = {
      id: Date.now().toString(),
      subjectCode: searchSubject,
      questions: selected,
    };

    setExams([...exams, exam]);
  };

  return (
    <div
      style={{
        background: "#f5f5f5",
        minHeight: "100vh",
        padding: 30,
      }}
    >
      <div style={{ maxWidth: 1200, margin: "auto" }}>

        <h1 style={{ marginBottom: 30 }}>Hệ thống quản lý đề thi</h1>

        {/* Danh mục môn học */}
        <Card title="Danh mục môn học" style={{ marginBottom: 20 }}>
          <Space style={{ marginBottom: 20 }}>
            <Input placeholder="Mã môn" onChange={(e) => setSubjectCode(e.target.value)} />
            <Input placeholder="Tên môn" onChange={(e) => setSubjectName(e.target.value)} />
            <Input
              type="number"
              placeholder="Tín chỉ"
              onChange={(e) => setCredits(Number(e.target.value))}
            />
            <Button type="primary" danger onClick={addSubject}>
              Thêm môn
            </Button>
          </Space>

          <Table
            dataSource={subjects}
            rowKey="code"
            columns={[
              { title: "Mã", dataIndex: "code" },
              { title: "Tên", dataIndex: "name" },
              { title: "Tín chỉ", dataIndex: "credits" },
            ]}
          />
        </Card>

        <Card title="Quản lý câu hỏi" style={{ marginBottom: 20 }}>
          <Row gutter={16} style={{ marginBottom: 20 }}>
            <Col span={4}>
              <Input placeholder="Mã môn" onChange={(e) => setQSubject(e.target.value)} />
            </Col>

            <Col span={8}>
              <Input placeholder="Nội dung" onChange={(e) => setQContent(e.target.value)} />
            </Col>

            <Col span={4}>
              <Input placeholder="Khối kiến thức" onChange={(e) => setQBlock(e.target.value)} />
            </Col>

            <Col span={4}>
              <Select
                defaultValue="Dễ"
                style={{ width: "100%" }}
                onChange={(value) => setQDifficulty(value)}
                options={[
                  { value: "Dễ", label: "Dễ" },
                  { value: "Trung bình", label: "Trung bình" },
                  { value: "Khó", label: "Khó" },
                  { value: "Rất khó", label: "Rất khó" },
                ]}
              />
            </Col>

            <Col span={4}>
              <Button type="primary" danger block onClick={addQuestion}>
                Thêm câu hỏi
              </Button>
            </Col>
          </Row>

          <Space style={{ marginBottom: 20 }}>
            <Input placeholder="Môn học" onChange={(e) => setSearchSubject(e.target.value)} />

            <Select
              defaultValue=""
              style={{ width: 150 }}
              onChange={(value) => setSearchDifficulty(value)}
              options={[
                { value: "", label: "Tất cả" },
                { value: "Dễ", label: "Dễ" },
                { value: "Trung bình", label: "Trung bình" },
                { value: "Khó", label: "Khó" },
                { value: "Rất khó", label: "Rất khó" },
              ]}
            />
          </Space>

          <Table
            dataSource={filteredQuestions}
            rowKey="id"
            columns={[
              { title: "ID", dataIndex: "id" },
              { title: "Môn", dataIndex: "subjectCode" },
              { title: "Nội dung", dataIndex: "content" },
              { title: "Mức độ", dataIndex: "difficulty" },
              { title: "Khối", dataIndex: "block" },
            ]}
          />
        </Card>

    
        <Card title="Tạo đề thi" style={{ marginBottom: 20 }}>
          <Space>
            <Input
              type="number"
              placeholder="Số câu dễ"
              onChange={(e) => setEasyCount(Number(e.target.value))}
            />
            <Input
              type="number"
              placeholder="Số câu trung bình"
              onChange={(e) => setMediumCount(Number(e.target.value))}
            />
            <Input
              type="number"
              placeholder="Số câu khó"
              onChange={(e) => setHardCount(Number(e.target.value))}
            />
            <Button type="primary" danger onClick={createExam}>
              Tạo đề
            </Button>
          </Space>
        </Card>
        
        <Card title="Danh sách đề thi">
          {exams.map((exam) => (
            <div key={exam.id} style={{ marginBottom: 20 }}>
              <h3>Đề {exam.id}</h3>

              <ul>
                {exam.questions.map((q) => (
                  <li key={q.id}>{q.content}</li>
                ))}
              </ul>
            </div>
          ))}
        </Card>

      </div>
    </div>
  );
}