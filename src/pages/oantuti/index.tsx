import { useState } from "react";
import "./RockPaperScissors.css";
type Choice = "Kéo" | "Búa" | "Bao";

interface HistoryItem {
  player: Choice;
  computer: Choice;
  result: string;
}

export default function RockPaperScissors() {
  const choices: Choice[] = ["Kéo", "Búa", "Bao"];

  const [result, setResult] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const getResult = (player: Choice, computer: Choice) => {
    if (player === computer) return "Hòa";

    if (
      (player === "Kéo" && computer === "Bao") ||
      (player === "Búa" && computer === "Kéo") ||
      (player === "Bao" && computer === "Búa")
    ) {
      return "Bạn thắng";
    }

    return "Bạn thua";
  };

  const play = (playerChoice: Choice) => {
    const computerChoice =
      choices[Math.floor(Math.random() * choices.length)];

    const gameResult = getResult(playerChoice, computerChoice);

    setResult(`Bạn: ${playerChoice} | Máy: ${computerChoice} → ${gameResult}`);

    setHistory([
      { player: playerChoice, computer: computerChoice, result: gameResult },
      ...history,
    ]);
  };

  return (
    <div className="game-container">
      <h1> Game Oẳn Tù Tì</h1>

      <div className="buttons">
        <button onClick={() => play("Kéo")}>✌ Kéo</button>
        <button onClick={() => play("Búa")}>✊ Búa</button>
        <button onClick={() => play("Bao")}>✋ Bao</button>
      </div>

      {result && <h2 className="result">{result}</h2>}

      <div className="history-box">
        <h3>Lịch sử ván đấu</h3>
        <ul>
          {history.map((item, index) => (
            <li key={index}>
              Bạn: {item.player} - Máy: {item.computer} → {item.result}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}