import { useEffect, useState } from "react";
import ConnectSquare from "./ConnectSquare";

const ConnectFour = () => {
  const [currentPlayer, setCurrentPlayer] = useState("red");
  const [gameBoard, setGameBoard] = useState(Array(16).fill(null));

  const start = () => {
    // TODO : Do the start things.
  };

  const restart = () => {
    // TODO : Do the restart things.
  };

  const select = (id) => {
    if (gameBoard[id] === null) {
      let tempBoard = gameBoard.slice();
      tempBoard[id] = currentPlayer;
      setGameBoard(tempBoard);
      if (currentPlayer === "red") {
        setCurrentPlayer("blue");
      } else setCurrentPlayer("red");
    } else {
      // todo : need to notify user?
    }
  };

  useEffect(() => {
    // TODO : Do I need to do these things?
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
          <ConnectSquare id={0} value={gameBoard[0]} click={() => select(0)} />
          <ConnectSquare id={1} value={gameBoard[1]} click={() => select(1)} />
          <ConnectSquare id={2} value={gameBoard[2]} click={() => select(2)} />
          <ConnectSquare id={3} value={gameBoard[3]} click={() => select(3)} />
        </div>
      </div>
    </div>
  );
};

export default ConnectFour;
