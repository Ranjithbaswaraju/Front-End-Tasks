

import { useState } from 'react'
import './App.css'
import CardComponent from './Components/CardComponent'

function App() {
const[showProfile,setShowProfile]=useState("")

const user={
  name:"Jane Dow",
  address:"New York City",
  age:24,
  avatar:
  "https://i.pravatar.cc/150?img=5"
}

  return (
    <>  
    <div>
      <button onClick={()=>setShowProfile(!showProfile)}>
        {showProfile ? "Hide Profile" :"Show Profile"}
      </button>

      {
        showProfile && (
          <CardComponent
          name={user.name}
          age={user.age}
          address={user.address}
          avatar={user.avatar}
          />
        )
      }
    </div>
      
    </>
  )
}

export default App
