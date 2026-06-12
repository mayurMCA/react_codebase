import { useReducer } from "react";
import "./App.css";
import { FaInfoCircle } from "react-icons/fa";

// const reducer = (state, action) => {
//   console.log(state, action);

//   if (action.type == "INCREMENT") {
//     return state + 1;
//   }

//    if (action.type == "DECREMENT") {
//     return state - 1;
//   }

//   return state;
// };

const reducer = (state, action) => {
  console.log(state, action);
  switch (action.type) {
    case "INCREMENT":
      return state + 1;

    case "DECREMENT":
      return state - 1;

    case "MULTIBYVALUE":
      return state * action.paylod;

    default:
      return state;
  }
};




function App() {
  const [count, dispatch] = useReducer(reducer, 1);

  return (
    <>
      <h2>Count : {count}</h2>

      <button onClick={() => dispatch({ type: "INCREMENT" })}>
        Increment <FaInfoCircle />
      </button>
      <button onClick={() => dispatch({ type: "DECREMENT" })}>Decrement</button>
      <button onClick={() => dispatch({ type: "MULTIBYVALUE", paylod: 7 })}>
        Multiply by 7
      </button>
    </>
  );
}

export default App;
