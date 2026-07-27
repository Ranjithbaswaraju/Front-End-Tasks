

import { useState } from 'react'
import './App.css'
import RegistrationTask from './Components/Registraion'

function App() {
  const[name,setName]=useState("")
    const[email,setEmail]=useState("")
    const[age,setAge]=useState("")
    const[hobbies,setHobbies]=useState([""])

  return (
    <>
      <RegistrationTask
      name={name}
      setName={setName}
      email={email}
      setEmail={setEmail}
      age={age}
      setAge={setAge}
      hobbies={hobbies}
      setHobbies={setHobbies}
      />
    </>
  )
}

export default App
