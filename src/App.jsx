import { useState } from "react";

export default function App() {
  const moves = ["Rock", "Paper", "Scissors"];

  const emojis = {
    Rock: "🪨",
    Paper: "📄",
    Scissors: "✂️",
  };

  const [userMove, setUserMove] = useState("");
  const [computerMove, setComputerMove] = useState("");
  const [result, setResult] = useState("");
  const [score, setScore] = useState({ user: 0, computer: 0 });

  function getComputerMove() {
    const randomIndex = Math.floor(Math.random() * 3);
    return moves[randomIndex];
  }

  function getWinner(user, computer) {
    if (user === computer) return "Draw";

    if (
      (user === "Rock" && computer === "Scissors") ||
      (user === "Paper" && computer === "Rock") ||
      (user === "Scissors" && computer === "Paper")
    ) {
      return "You Win";
    } else {
      return "Computer Wins";
    }
  }

  function handleClick(move) {
    const compMove = getComputerMove();

    setUserMove(move);
    setComputerMove(compMove);

    const winner = getWinner(move, compMove);
    setResult(winner);

    if (winner === "You Win") {
      setScore((prev) => ({ ...prev, user: prev.user + 1 }));
    } else if (winner === "Computer Wins") {
      setScore((prev) => ({ ...prev, computer: prev.computer + 1 }));
    }
  }

  function resetGame() {
    setUserMove("");
    setComputerMove("");
    setResult("");
    setScore({ user: 0, computer: 0 });
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Rock Paper Scissors</h1>

      <h2>
        Computer: {computerMove && emojis[computerMove]} | You:{" "}
        {userMove && emojis[userMove]}
      </h2>

      <h3>{result}</h3>

      <div>
        <button onClick={() => handleClick("Rock")}>🪨</button>
        <button onClick={() => handleClick("Paper")}>📄</button>
        <button onClick={() => handleClick("Scissors")}>✂️</button>
      </div>

      <h3>
        Score → You: {score.user} | Computer: {score.computer}
      </h3>

      <button onClick={resetGame}>Reset Game</button>
    </div>
  );
}