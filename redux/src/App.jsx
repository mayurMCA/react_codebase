import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import { decrement, increment, incrementByValue } from "./redux/counterSlice/counterSlice";
import Example1 from "./components/Example1";

function App() {
  const count = useSelector((state) => state.counter.value);
  const dispach = useDispatch();

  return (
    <>
      <h2>Count : {count}</h2>

      <button onClick={() => dispach(increment())}>Increment</button>
      <button onClick={() => dispach(decrement())}>Decrement</button>
      <button onClick={() => dispach(incrementByValue({
        name :"Mayur",
        value:7
      }))}>Decrement</button>


      <br /><hr /><br />

      <Example1/>
    </>
  );
}

export default App;
