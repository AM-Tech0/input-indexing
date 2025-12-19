import React,{useState} from 'react'
const Card = () => {
    const [input, setInput]=useState("");
    function inputHandler(event){
        event.preventDefault();
        setInput(event.target.value);
    }
    const   [submit, setSubmit]=useState("");
   function submitHandler(event){
    event.preventDefault();
    setTimeout(()=>{
         setSubmit(input);
    },1000)
       
   }

  return (
    <div>
        <form onClick={submitHandler}>
            <div>
                <label>Enter the data that you want to print.</label>
                <input type='text' value={input} onChange={inputHandler}></input>
            </div>
            <div>
                <button type='submit'>Submit</button>
            </div>
        </form>
        <div>
            <p>{submit}</p>
        </div>
    </div>
  )
}

export default Card