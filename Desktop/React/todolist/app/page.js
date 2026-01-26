"use client";
import React, { useEffect,useState } from "react";




export default function page() {
  const [title, settitle] = useState("");
  const [Desc, setDesc] = useState("");
  const [maintask, setmaintask] = useState([])
  const submitHandler = (e) =>{
    e.preventDefault() //page ne reload na kare inbulid method
    setmaintask([...maintask, {title,Desc }]); //simple array na ander value store thay console per
     settitle("")
    setDesc("")
    console.log(maintask);  
  }
  const deleteHandler = (i) =>{
    let copyTask = [...maintask]
    copyTask.splice(i,0) //fun je I index per delete kare value index per thi
    setmaintask(copyTask);
  }
  let randerTask = <h2>No Task Avalible</h2>
  if(maintask.length>0)
  {
    randerTask =  maintask.map ((t,i)=>{
      return(
        <li key={i} className="flex items-center justify-between ">

        <div className="flex justify-between w-2/3 mb-5">
          <h5 className="text-xl font-semibold">{t.title}</h5>
          <h6 className="text-xl font-semibold">{t.Desc}</h6>
        </div>
        <button onClick={()=>{
          deleteHandler(i);//tile ni value index vise store kare and  key n a ander {unique identifier store kre}
        }} className="px-4 py-2 font-bold text-white bg-red-400 rounded">Delete</button>
        </li>
      )
    })
  }
  
  return (
    <>
    
      <h1 className="h-24 p-4 text-3xl text-center text-white bg-black ">
        My TodoList
      </h1>
      <form onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="Enter Task here"
          className="px-4 py-2 m-5 text-2xl border-4 border-zinc-600"
          value={title}
          onChange={(s)=>{
            settitle(s.target.value);
          }}
        ></input>
        <input
          type="text"
          placeholder="Enter Describtion here"
          className="px-4 py-2 m-5 text-2xl border-4 border-zinc-600"
          value={Desc}
          onChange={(s)=>{ //simple ae value obj na ander value batave je Des ma task lakhyo ae ni console per
            setDesc(s.target.value);
          }}
        ></input>
        <button className="px-4 py-2 text-white bg-black">Add Task</button>
      </form>
       <hr></hr>
      <div className="p-8 bg-slate-200">
        <ul>
         {randerTask} 
        </ul>

       
      </div>
    </>
  );
}
