import Title from "../Title/Title";
import ConnectFour from "./ConnectFour";
import TicTacToe from "./TicTacToe";

const NewGame = ({ goBack }) => {
  return (
    <div>
      <Title text={"New Game!"} />

      <TicTacToe />
      <ConnectFour />
      <div>
        <button onClick={goBack}>Back</button>
      </div>
    </div>
  );
};

export default NewGame;
