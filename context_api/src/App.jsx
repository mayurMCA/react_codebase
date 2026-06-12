import './App.css'
import Example1 from './components/Example1'
import Example2 from './components/Example2'
import Example3 from './components/Example3'
import {userContext, infoContext} from './context/userContext'

function App() {

  // let name = "Mayur"

  const student = {
    name: "Kunal",
    email: "kunal@gamil.com",
    age: 25,
    handleClick: handleClick
  }


  function handleClick() {
    alert("This is alert Message")
  }

  let skills = ['HTML', 'CSS', 'JavaScript']


  return (
    <>
      {/* <Example1 name1 ={name} /> */}

<userContext.Provider value={student}>
  <Example1 />
  <Example2 />
</userContext.Provider>

<br />
<hr />
<br />

<infoContext.Provider value={{student, skills}}>
<Example3 />
</infoContext.Provider>

    </>
  )
}

export default App
