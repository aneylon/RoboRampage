import { useState } from "react";
import MainMenu from "../Menu/MainMenu";
import SavedGamesMenu from "../Menu/SavedGamesMenu";
import SettingsMenu from "../Menu/SettingsMenu";
import NewGame from "./NewGame";

const Game = () => {
  const [showMainMenu, setShowMainMenu] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [showNewGame, setShowNewGame] = useState(false);
  const [showSaves, setShowSaves] = useState(false);

  const goBack = () => {
    setShowMainMenu(true);
    setShowSaves(false);
    setShowSettings(false);
    setShowNewGame(false);
  };

  const showSettingsMenu = () => {
    setShowMainMenu(false);
    setShowSettings(true);
  };

  const showSavesMenu = () => {
    setShowMainMenu(false);
    setShowSaves(true);
  };

  const showNewGameMenu = () => {
    setShowNewGame(true);
    setShowMainMenu(false);
  };

  return (
    <div>
      {showMainMenu && (
        <MainMenu
          showSettingsMenu={showSettingsMenu}
          showSavesMenu={showSavesMenu}
          showNewGameMenu={showNewGameMenu}
        />
      )}
      {showSaves && <SavedGamesMenu goBack={goBack} />}
      {showSettings && <SettingsMenu goBack={goBack} />}
      {showNewGame && <NewGame goBack={goBack} />}
    </div>
  );
};

export default Game;
