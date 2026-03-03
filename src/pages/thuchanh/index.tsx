import { useState } from "react";
import { Card, InputNumber, Button, message } from "antd";

export default function ThucHanh() {
  const [randomNumber, setRandomNumber] = useState(
    Math.floor(Math.random() * 100) + 1
  );
  const [guess, setGuess] = useState<number | null>(null);
  const [count, setCount] = useState(0);

  const handleGuess = () => {
    if (guess === null) {
      message.warning("Vui lòng nhập số!");
      return;
    }

    if (count >= 10) {
      message.error("Bạn đã hết lượt!");
      return;
    }

    const newCount = count + 1;
    setCount(newCount);

    if (guess < randomNumber) {
      message.info("Bạn đoán quá thấp!");
    } else if (guess > randomNumber) {
      message.info("Bạn đoán quá cao!");
    } else {
      message.success(" Chúc mừng! Bạn đã đoán đúng!");
      return;
    }

    if (newCount === 10 && guess !== randomNumber) {
      message.error(`Bạn đã hết lượt! Số đúng là ${randomNumber}`);
    }
  };

  const handleReset = () => {
    setRandomNumber(Math.floor(Math.random() * 100) + 1);
    setGuess(null);
    setCount(0);
    message.success("Game mới bắt đầu!");
  };

  return (
     <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",  
      background: "#f0f2f5"
    }}
  >
    <Card title=" Game Đoán Số" style={{ maxWidth: 400 }}>
      <p>Nhập số từ 1 đến 100</p>
      <InputNumber
        min={1}
        max={100}
        value={guess}
        onChange={(value) => setGuess(value)}
        style={{ width: "100%", marginBottom: 10 }}
      />
      <Button type="primary" block onClick={handleGuess}>
        Đoán
      </Button>

      <Button
        style={{ marginTop: 10 }}
        block
        onClick={handleReset}
      >
        Chơi lại
      </Button>

      <p style={{ marginTop: 10 }}>Số lượt đã chơi: {count}/10</p>
    </Card>
    </div>
  );
}