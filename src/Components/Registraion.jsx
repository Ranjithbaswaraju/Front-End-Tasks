import React, { useEffect, useRef } from "react";
import FormField from "./FormFields";

const RegistrationTask = ({
  name,
  setName,
  email,
  setEmail,
  age,
  setAge,
  hobbies,
  setHobbies,
}) => {

 const nameRef = useRef();

 //Focus the input 
useEffect(()=>{
    nameRef.current.focus()
},[])

  const submitHandler = (e) => {
    e.preventDefault();

    console.log("Name",name)
    console.log("Email",email)
    console.log("Age",age)
    console.log("Hobbies",hobbies)    



};

const addHobbi=()=>{
    let temp=[...hobbies]
    temp.push("");
    setHobbies(temp)
}

const removeHobbi=(index)=>{
    if(hobbies.length==1){
        alert("Atleast one Hobby is required")
        return
    }

    const updatedHobby=hobbies.filter((_,ind)=>index!=ind)
    setHobbies(updatedHobby)
    
}

const changeHobbi=(index,value)=>{
    let temp=[...hobbies]
    temp[index]=value
    setHobbies(temp)

}
  return (
    <>
      <form onSubmit={submitHandler}>
        <FormField label={"Name"}>
          <input
            ref={nameRef}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </FormField>
        <FormField label={"Email"}>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </FormField>

        <FormField label={"Age"}>
          <input
            type="text"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </FormField>

        <h3>Hobbies</h3>
        {
            hobbies.map((item,index)=>{
                return(
                    <>
                    <div key={index}>
                        <input
                        type="text"
                        // value={}
                        onChange={(e)=>changeHobbi(e.target.value)}
                        />
                        <button onClick={()=>removeHobbi(index)}>Remove</button>
                    </div>
                    </>
                )
            })
        }
        <button type="button" onClick={addHobbi}> + ADD Hobbie</button>
        <br/>
        <br/>

        <button type="submit">Submit</button>
      </form>
    </>
  );
};

export default RegistrationTask