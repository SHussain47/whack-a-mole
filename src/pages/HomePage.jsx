import { useGameContext } from "../context/GameContext";

export default function HomePage() {
  // ToDo: Will need to create a start function in context file later
  const { start } = useGameContext();

  return (
    <>
      <section className="welcome-msg">
        <p>Welcome</p>
        <p>Click PLAY to begin!</p>
        <button onClick={start}>PLAY</button>
      </section>
    </>
  );
}
