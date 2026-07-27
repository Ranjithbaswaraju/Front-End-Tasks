import React from "react";


const FormField=({label,children})=>{
    return(
        <>
        <label>{label}</label>
        <br/>
        {children}
        <br/>
        <br/>
        </>

    )
    

}
export default FormField;