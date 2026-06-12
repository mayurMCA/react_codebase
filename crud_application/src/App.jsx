import './App.css'
import UserForm from './components/UserForm'
import UserList from './components/UserList'
import { BrowserRouter, Routes, Route } from "react-router";

function App() {

  return (
   <>
<BrowserRouter>
<Routes>
  <Route path='/' element={<UserList/>} />
  <Route path='/user-form' element={<UserForm />} />
  <Route path='/user-form/:id' element={<UserForm />} />
</Routes>
</BrowserRouter>

   {/* <UserList/>
   <UserForm /> */}
   </>
  )
}

export default App
