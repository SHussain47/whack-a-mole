import HomePage from "./pages/HomePage";
import GamePage from "./pages/GamePage";
import Scoreboard from "./components/Scoreboard";
import { useGameContext } from "./context/GameContext";

export default function App() {
  // ToDo: Will need to create a playing function in context file later
  const { playing } = useGameContext();
  
  return (
    <>
      <h1>Whack a Mole</h1>
      {playing ? <GamePage /> : <HomePage />}
    </>
  );
}
