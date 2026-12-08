import { useEffect, useState } from "react";
import ConnectSquare from "./ConnectSquare";

const ConnectFour = () => {
  const [currentPlayer, setCurrentPlayer] = useState("red");
  const [winner, setWinner] = useState(null);
  const [gameBoard, setGameBoard] = useState(Array(42).fill(null));
  const [newGameBoard, setNewGameBoard] = useState(
    Array(7).fill(Array(6).fill(null)),
  );

  const start = () => {
    // TODO : Do the start things.
  };

  const restart = () => {
    // TODO : Do the restart things.
    setNewGameBoard(Array(7).fill(Array(6).fill(null)));
  };

  const checkForWinner = () => {
    // todo : how to check for winner?
    // todo : check vertical
    for (var i = 0; i < newGameBoard.length; i++) {
      var count = 0;
      for (var j = 0; j < newGameBoard[i].length; j++)
        if (newGameBoard[i][j] === currentPlayer) count++;
      if (count === 4) setWinner(currentPlayer);
      if (newGameBoard[i][j] !== currentPlayer) break; // skip once it's clear this row won't 'win'
    }
    // todo : check horizontal
    // todo : check diagonal left
    // todo : check diagonal right
    setWinner(currentPlayer.toLocaleUpperCase());
  };

  const selectColumn = (id) => {
    // console.info("clicked column :", id);
    checkForWinner();
  };

  const select = (id) => {
    if (gameBoard[id] === null) {
      let tempBoard = gameBoard.slice();
      tempBoard[id] = currentPlayer;
      setGameBoard(tempBoard);
      if (currentPlayer === "red") {
        setCurrentPlayer("blue");
      } else setCurrentPlayer("red");
      checkForWinner();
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
      <div>Current Player : {currentPlayer}</div>
      {winner && <div>{winner}, A Winner is YOU!</div>}
      <div className="board-two">
        <div className="column">
          <button className="row" onClick={() => selectColumn(1)}>
            1
          </button>
          <button className="row" onClick={() => selectColumn(2)}>
            2
          </button>
          <button className="row" onClick={() => selectColumn(3)}>
            3
          </button>
          <button className="row" onClick={() => selectColumn(4)}>
            4
          </button>
          <button className="row" onClick={() => selectColumn(5)}>
            5
          </button>
          <button className="row" onClick={() => selectColumn(6)}>
            6
          </button>
          <button className="row" onClick={() => selectColumn(7)}>
            7
          </button>
        </div>
      </div>
      <div className="board">
        <div className="row">
          <ConnectSquare id={0} value={gameBoard[0]} click={() => select(0)} />
          <ConnectSquare id={1} value={gameBoard[1]} click={() => select(1)} />
          <ConnectSquare id={2} value={gameBoard[2]} click={() => select(2)} />
          <ConnectSquare id={3} value={gameBoard[3]} click={() => select(3)} />
          <ConnectSquare id={4} value={gameBoard[4]} click={() => select(4)} />
          <ConnectSquare id={5} value={gameBoard[5]} click={() => select(5)} />
          <ConnectSquare id={6} value={gameBoard[6]} click={() => select(6)} />
        </div>
        <div className="row">
          <ConnectSquare id={7} value={gameBoard[7]} click={() => select(7)} />
          <ConnectSquare id={8} value={gameBoard[8]} click={() => select(8)} />
          <ConnectSquare id={9} value={gameBoard[9]} click={() => select(9)} />
          <ConnectSquare
            id={10}
            value={gameBoard[10]}
            click={() => select(10)}
          />
          <ConnectSquare
            id={11}
            value={gameBoard[11]}
            click={() => select(11)}
          />
          <ConnectSquare
            id={12}
            value={gameBoard[12]}
            click={() => select(12)}
          />
          <ConnectSquare
            id={13}
            value={gameBoard[13]}
            click={() => select(13)}
          />
        </div>
        <div className="row">
          <ConnectSquare
            id={14}
            value={gameBoard[14]}
            click={() => select(14)}
          />
          <ConnectSquare
            id={15}
            value={gameBoard[15]}
            click={() => select(15)}
          />
          <ConnectSquare
            id={16}
            value={gameBoard[16]}
            click={() => select(16)}
          />
          <ConnectSquare
            id={17}
            value={gameBoard[17]}
            click={() => select(17)}
          />
          <ConnectSquare
            id={18}
            value={gameBoard[18]}
            click={() => select(18)}
          />
          <ConnectSquare
            id={19}
            value={gameBoard[19]}
            click={() => select(19)}
          />
          <ConnectSquare
            id={20}
            value={gameBoard[20]}
            click={() => select(20)}
          />
        </div>
        <div className="row">
          <ConnectSquare
            id={21}
            value={gameBoard[21]}
            click={() => select(21)}
          />
          <ConnectSquare
            id={22}
            value={gameBoard[22]}
            click={() => select(22)}
          />
          <ConnectSquare
            id={23}
            value={gameBoard[23]}
            click={() => select(23)}
          />
          <ConnectSquare
            id={24}
            value={gameBoard[24]}
            click={() => select(24)}
          />
          <ConnectSquare
            id={25}
            value={gameBoard[25]}
            click={() => select(25)}
          />
          <ConnectSquare
            id={26}
            value={gameBoard[26]}
            click={() => select(26)}
          />
          <ConnectSquare
            id={27}
            value={gameBoard[27]}
            click={() => select(27)}
          />
        </div>
        <div className="row">
          <ConnectSquare
            id={28}
            value={gameBoard[28]}
            click={() => select(28)}
          />
          <ConnectSquare
            id={29}
            value={gameBoard[29]}
            click={() => select(29)}
          />
          <ConnectSquare
            id={30}
            value={gameBoard[30]}
            click={() => select(30)}
          />
          <ConnectSquare
            id={31}
            value={gameBoard[31]}
            click={() => select(31)}
          />
          <ConnectSquare
            id={32}
            value={gameBoard[32]}
            click={() => select(32)}
          />
          <ConnectSquare
            id={33}
            value={gameBoard[33]}
            click={() => select(33)}
          />
          <ConnectSquare
            id={34}
            value={gameBoard[34]}
            click={() => select(34)}
          />
        </div>
        <div className="row">
          <ConnectSquare
            id={35}
            value={gameBoard[35]}
            click={() => select(35)}
          />
          <ConnectSquare
            id={36}
            value={gameBoard[36]}
            click={() => select(36)}
          />
          <ConnectSquare
            id={37}
            value={gameBoard[37]}
            click={() => select(37)}
          />
          <ConnectSquare
            id={38}
            value={gameBoard[38]}
            click={() => select(38)}
          />
          <ConnectSquare
            id={39}
            value={gameBoard[39]}
            click={() => select(39)}
          />
          <ConnectSquare
            id={40}
            value={gameBoard[40]}
            click={() => select(40)}
          />
          <ConnectSquare
            id={41}
            value={gameBoard[41]}
            click={() => select(41)}
          />
        </div>
      </div>
    </div>
  );
};

export default ConnectFour;
