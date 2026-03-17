import { useState } from "react";
import {Layout, Menu,Input,Button,Select,DatePicker,Table,Tag,message,} from "antd";
import dayjs from "dayjs";

const { Sider, Content } = Layout;

export default function App() {
  const [page, setPage] = useState("appointments");

 
  const [employees, setEmployees] = useState([
    { id: 1, name: "Nguyễn Văn A" },
  ]);

  const [services, setServices] = useState([
    { id: 1, name: "Cắt tóc", price: 40000 },
     { id: 2, name: "Gội Đầu", price: 20000 },
      { id: 3, name: "Hút Mụn", price: 70000 },
       { id: 4, name: "Nhuộm tóc", price: 100000 },
  ]);

  const [appointments, setAppointments] = useState([]);


  const [customer, setCustomer] = useState("");
  const [emp, setEmp] = useState(null);
  const [ser, setSer] = useState(null);
  const [date, setDate] = useState(null);


  const isConflict = (empId, time) => {
    return appointments.some(
      (a) =>
        a.employeeId === empId &&
        dayjs(a.date).format("YYYY-MM-DD HH:mm") ===
          dayjs(time).format("YYYY-MM-DD HH:mm")
    );
  };


  const handleBooking = () => {
    if (!customer || !emp || !ser || !date) {
      message.error("Thiếu dữ liệu!");
      return;
    }

    if (isConflict(emp, date)) {
      message.error("Trùng lịch!");
      return;
    }

    setAppointments([
      ...appointments,
      {
        id: Date.now(),
        customer,
        employeeId: emp,
        serviceId: ser,
        date,
        status: "Chờ duyệt",
      },
    ]);

    message.success("Đặt lịch thành công!");
  };


  const updateStatus = (id, status) => {
    setAppointments(
      appointments.map((a) =>
        a.id === id ? { ...a, status } : a
      )
    );
  };


  const [filter, setFilter] = useState("all");

  const filtered = appointments.filter((a) =>
    filter === "all" ? true : a.status === filter
  );

 
  const columns = [
    { title: "Khách", dataIndex: "customer" },
    {
      title: "Dịch vụ",
      render: (_, r) =>
        services.find((s) => s.id === r.serviceId)?.name,
    },
    {
      title: "Nhân viên",
      render: (_, r) =>
        employees.find((e) => e.id === r.employeeId)?.name,
    },
    {
      title: "Ngày giờ",
      render: (_, r) =>
        dayjs(r.date).format("DD/MM/YYYY HH:mm"),
    },
    {
      title: "Trạng thái",
      render: (_, r) => (
        <Tag
          color={
            r.status === "Chờ duyệt"
              ? "orange"
              : r.status === "Xác nhận"
              ? "green"
              : r.status === "Hoàn thành"
              ? "blue"
              : "red"
          }
        >
          {r.status}
        </Tag>
      ),
    },
    {
      title: "Thao tác",
      render: (_, r) => (
        <>
          <Button onClick={() => updateStatus(r.id, "Xác nhận")}>
            Xác nhận
          </Button>
          <Button
            onClick={() => updateStatus(r.id, "Hoàn thành")}
            style={{ marginLeft: 5 }}
          >
            Hoàn thành
          </Button>
          <Button
            danger
            onClick={() => updateStatus(r.id, "Hủy")}
            style={{ marginLeft: 5 }}
          >
            Hủy
          </Button>
        </>
      ),
    },
  ];

  // UI
  const renderPage = () => {
    switch (page) {
      case "booking":
        return (
          <div>
            <h2>Đặt lịch</h2>

            <Input
              placeholder="Tên khách"
              onChange={(e) => setCustomer(e.target.value)}
            />

            <Select
              placeholder="Dịch vụ"
              style={{ width: "100%", marginTop: 10 }}
              onChange={setSer}
              options={services.map((s) => ({
                value: s.id,
                label: s.name,
              }))}
            />

            <Select
              placeholder="Nhân viên"
              style={{ width: "100%", marginTop: 10 }}
              onChange={setEmp}
              options={employees.map((e) => ({
                value: e.id,
                label: e.name,
              }))}
            />

            <DatePicker
              showTime
              style={{ width: "100%", marginTop: 10 }}
              onChange={setDate}
            />

            <Button
              type="primary"
              onClick={handleBooking}
              style={{ marginTop: 10 }}
            >
              Đặt lịch
            </Button>
          </div>
        );

      case "employees":
        return (
          <div>
            <h2>Nhân viên</h2>
            <Button
              onClick={() =>
                setEmployees([
                  ...employees,
                  {
                    id: Date.now(),
                    name: "NV mới",
                  },
                ])
              }
            >
              + Thêm nhân viên
            </Button>
            {employees.map((e) => (
              <p key={e.id}>{e.name}</p>
            ))}
          </div>
        );

      case "services":
        return (
          <div>
            <h2>Dịch vụ</h2>
            <Button
              onClick={() =>
                setServices([
                  ...services,
                  {
                    id: Date.now(),
                    name: "Dịch vụ mới",
                    price: 0,
                  },
                ])
              }
            >
              + Thêm DV
            </Button>
            {services.map((s) => (
              <p key={s.id}>{s.name}</p>
            ))}
          </div>
        );

      case "stats":
        return (
          <div>
            <h2>Thống kê</h2>
            <p>Tổng lịch: {appointments.length}</p>
            <p>
              Hoàn thành:{" "}
              {appointments.filter((a) => a.status === "Hoàn thành").length}
            </p>
          </div>
        );

      default:
        return (
          <div>
            <h2>Lịch hẹn</h2>

            <Select
              value={filter}
              onChange={setFilter}
              style={{ width: 150, marginBottom: 10 }}
              options={[
                { value: "all", label: "Tất cả" },
                { value: "Chờ duyệt", label: "Chờ duyệt" },
                { value: "Xác nhận", label: "Xác nhận" },
                { value: "Hoàn thành", label: "Hoàn thành" },
                { value: "Hủy", label: "Hủy" },
              ]}
            />

            <Table dataSource={filtered} columns={columns} />
          </div>
        );
    }
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider>
        <Menu
          theme="dark"
          onClick={(e) => setPage(e.key)}
          items={[
            { key: "appointments", label: "Lịch hẹn" },
            { key: "booking", label: "Đặt lịch" },
            { key: "employees", label: "Nhân viên" },
            { key: "services", label: "Dịch vụ" },
            { key: "stats", label: "Thống kê" },
          ]}
        />
      </Sider>

      <Layout>
        <Content style={{ padding: 20 }}>
          {renderPage()}
        </Content>
      </Layout>
    </Layout>
  );
}