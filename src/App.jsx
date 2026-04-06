import { useState } from "react";

function App() {
  const [userMove, setUserMove] = useState("");
  const [computerMove, setComputerMove] = useState("");
  const [result, setResult] = useState("");

  const [rounds, setRounds] = useState(0);

  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);

  const [history, setHistory] = useState([]);

  const [userStreak, setUserStreak] = useState(0);
  const [computerStreak, setComputerStreak] = useState(0);

  const handleClick = (move) => {
    const computer = generateComputerMove();
    const winner = getWinner(move, computer);

    setUserMove(move);
    setComputerMove(computer);
    setResult(winner);

    setRounds(rounds + 1);

    if (winner === "You Win") {
      const newScore = userScore + 1;
      setUserScore(newScore);

      if (newScore % 5 === 0) {
        setUserStreak(userStreak + 1);
      }
    }

    if (winner === "Computer Wins") {
      const newScore = computerScore + 1;
      setComputerScore(newScore);

      if (newScore % 5 === 0) {
        setComputerStreak(computerStreak + 1);
      }
    }

    setHistory([...history, `${move} vs ${computer} → ${winner}`]);
  };

  function generateComputerMove() {
    const random = Math.random();

    if (random < 0.33) return "Rock";
    else if (random < 0.66) return "Paper";
    else return "Scissor";
  }

  function getWinner(user, computer) {
    if (user === computer) return "Draw";

    if (
      (user === "Rock" && computer === "Scissor") ||
      (user === "Paper" && computer === "Rock") ||
      (user === "Scissor" && computer === "Paper")
    ) {
      return "You Win";
    }

    return "Computer Wins";
  }

  function resetGame() {
    setUserMove("");
    setComputerMove("");
    setResult("");
    setRounds(0);
    setUserScore(0);
    setComputerScore(0);
    setHistory([]);
    setUserStreak(0);
    setComputerStreak(0);
  }

  return (
    <div>
      <h1>Rock Paper Scissor Game</h1>
      <h2>Computer vs You</h2>

      <h3>Rounds : {rounds}</h3>

      <h3>Score : You {userScore} - {computerScore} Computer</h3>

      <h3>Streak : You {userStreak} - {computerStreak}</h3>

      <h3>You : {userMove}</h3>
      <h3>Computer : {computerMove}</h3>

      <h2>{result}</h2>

      <button onClick={() => handleClick("Rock")}>Rock 🪨</button>
      <button onClick={() => handleClick("Paper")}>Paper 📄</button>
      <button onClick={() => handleClick("Scissor")}>Scissor ✂️</button>

      <br /><br />

      <button onClick={resetGame}>Reset</button>

      <h3>Game History</h3>

      {history.map((item, index) => (
        <div key={index}>{item}</div>
      ))}
    </div>
  );
}

export default App;