import { useEffect, useState } from "react";

const ConnectFour = () => {
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [gameBoard, setGameBoard] = useState(Array(16).fill(null));

  const newGameBoard = () => {
    return Array(16).fill(null);
  };
  useEffect(() => {
    console.log("start it up");
    console.log(newGameBoard());
  }, []);

  return (
    <div>
      <h1>Connect Four</h1>
      <button>Start</button>
      <button>Restart</button>
      <div>Current Player : {currentPlayer}</div>
    </div>
  );
};

export default ConnectFour;
