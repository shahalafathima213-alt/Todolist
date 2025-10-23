import React, {useState}from 'react'
import './Todo.css'



function Todo() {
    const[state, setstate]=useState('')
    const[list, setlist]=useState([])

function addstate(){
    if(state.trim()==="") return
    setlist([...list, state])
    setstate("")
}
function deletelist(index){
    setlist(list.filter((_,i)=>i!==index))
}


  return (
    <div className="container">
        <input className='inp.sec'
        type='text'
        value={state}
        onChange={(e)=>(setstate(e.target.value))} style={{width:"300px", height:"40px",borderRadius:"30px", marginRight:-10 }}/>
        <button className="add-button" onClick={()=>{addstate()}}>ADD</button>
        <ul className="list">
            {
                list.map((item, index)=>(
                    <li key={index}>{item}<button className="del-button"onClick={()=>deletelist(index)}>delete</button></li>
                ))
            }
        </ul>
    </div>
  )
}

export default Todo