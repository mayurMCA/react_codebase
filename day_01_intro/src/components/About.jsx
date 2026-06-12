import "../style/About.css"

function About() {

let student = {
  name: "mayur",
  isAdmin: false,
  age: 24, 
}

return(
  <>
  <h2 className="abc">This is My About Component</h2>
  <h3>Name: {student.name}</h3>
  <h3>isAdmin: {student.isAdmin ? "Student" : "Not Student"}</h3>
  <h3>Age: {student.age}</h3>


  </>
)
} 

export default About;


