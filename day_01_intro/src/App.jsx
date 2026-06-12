import About from "./components/About";
import Hero from "./components/Hero";

function App() {

  let style = {
    color: "red",
    backgroundColor: "yellow",
  };

  return (
    <>
      <h2 style={{ color: "red", backgroundColor: "yellow" }}>Hello S2P</h2>
      <p style={style}>This is My H2 Para</p>

      <About />
      <Hero />
    </>
  );
}

export default App;
