import Dashboard from "./Dashboard";

function Example1() {
  let isActive = false;

  if (isActive) {
    return <Dashboard />;
  } else {
    return <h2> This user Is Not Active</h2>;
  }
}

export default Example1;
