import "./App.css";
import Version from "./Components/Version/Version";
import VersionModal from "./Components/Modal/VersionModal";
import VersionContextProvider from "./Context/versionContext";
import ThemeContextProvider from "./Context/themeContext";
import AuthContextProvider from "./Context/authContext";
import Header from "./Components/Header/Header";
import Game from "./Components/Game/Game";
import About from "./Components/About/About";
import { Route, Routes } from "react-router";
import SignIn from "./Components/Auth/SignIn";
import SignUp from "./Components/Auth/SignUp";
import NotFound from "./Components/NotFound/NotFound";
import NewsList from "./Components/News/NewsList";
import NewsItem from "./Components/News/NewsItem";
import TicTacToe from "./Components/Game/TicTacToe";
import ConnectFour from "./Components/Game/ConnectFour";
import AddNews from "./Components/News/AddNews";

function App() {
  return (
    <AuthContextProvider>
      <ThemeContextProvider>
        <VersionContextProvider>
          <div className="App">
            <Header />
            <Routes>
              <Route index path="/" element={<Game />} />
              <Route path="signin" element={<SignIn />} />
              <Route path="signup" element={<SignUp />} />
              <Route path="about" element={<About />} />
              <Route path="news" element={<NewsList />} />
              <Route path="news/:id" element={<NewsItem />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
          <AddNews />
          <TicTacToe />
          <ConnectFour />
          <Version />
          <VersionModal />
        </VersionContextProvider>
      </ThemeContextProvider>
    </AuthContextProvider>
  );
}

export default App;
