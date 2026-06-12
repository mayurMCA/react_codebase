import './App.css'
import Child from './components/Child'
import Example1 from './components/Example1';
import Example2 from './components/Example2';
import Example3 from './components/Example3';

function App() {

  let name = "Mayur";

  return (
    <>
      {/* <Child name = {name} userName = "Mayur33007"
      student = {{
        name: "suddhu",
        gmail: "sid@gmail.com",
        age:56
      }}
      skills = {['HTML', 'CSS', 'JavaScript']}
      ></Child> */}


      {/* <Example1 
      name = {name} userName = "Mayur33007"
      student = {{
        name: "suddhu",
        gmail: "sid@gmail.com",
        age:56
      }}
      skills = {['HTML', 'CSS', 'JavaScript']}
      /> */}


<Example2 >
  <p>
    Our solar system features eight distinct planets orbiting the Sun, categorized into four inner rocky terrestrial planets (Mercury, Venus, Earth, Mars) and four outer gas/ice giants (Jupiter, Saturn, Uranus, Neptune). Formed ~4.6 billion years ago, these celestial bodies orbit in an elliptical path, with five recognized dwarf planets
  </p>
  <Example3 />
</Example2>

    </>
  )
}

export default App
