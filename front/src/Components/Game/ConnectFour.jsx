import { useEffect, useState } from "react";

const ConnectFour = () => {
  const [currentPlayer, setCurrentPlayer] = useState("red");
  const [gameBoard, setGameBoard] = useState(Array(16).fill(null));

  const newGameBoard = () => {
    return Array(16).fill(null);
  };

  const start = () => {
    console.log("start button");
  };

  const restart = () => {
    console.log("restart");
  };

  const select = (id) => {
    console.log("current player: ", currentPlayer, "square :", id);
    let tempBoard = gameBoard.slice();
    tempBoard[id] = currentPlayer;
    console.log(tempBoard);
    setGameBoard(tempBoard);
    if (currentPlayer === "red") {
      setCurrentPlayer("blue");
    } else setCurrentPlayer("red");
  };

  useEffect(() => {
    console.log("start it up");
    console.log(newGameBoard());
  }, []);

  return (
    <div>
      <h1>Connect Four</h1>
      <button onClick={start}>Start</button>
      <button onClick={restart}>Restart</button>
      <button onClick={select}>select</button>
      <div>Current Player : {currentPlayer}</div>
      <div className="board">
        <div className="row">
          <button className="square" onClick={() => select(0)}>
            {gameBoard[0]}
          </button>
          <button className="square" onClick={() => select(1)}>
            {gameBoard[1]}
          </button>
          <button className="square" onClick={() => select(2)}>
            {gameBoard[2]}
          </button>
          <button className="square" onClick={() => select(3)}>
            {gameBoard[3]}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConnectFour;
