import React,{useState} from 'react'
const Card = () => {
    const [input,setInput]=useState(" ");
    const [submit,setSubmit]=useState("");
    function changeHandler(event){
        event.preventDefault();
        setInput(event.target.value);
    }
    function submitHandler(){
        setSubmit(input);
    }
  return (
    <div>
        <form onClick={submitHandler}>
            <div>
            <label>Enter the input that you want to print</label>
            <input type='text' value={input} onChange={changeHandler}></input>
        </div>
        <div>
            <button type="submit">Submit</button>
        </div>
        </form>
        
        <div>
            <p>{submit}</p>
        </div>
    </div>
  )
}

export default Card