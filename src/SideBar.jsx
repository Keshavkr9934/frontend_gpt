import React from 'react'
import './SideBar.css'
import { MyContext } from './Mycontext';
import { useContext } from 'react';
import { useEffect } from 'react';
import {v1 as uuidv1} from 'uuid';
// import { set } from 'mongoose';

 function SideBar() {
  const { threads, setThreads  , currThreadId , setNewChat, setPrompt 
  , setReply,
  setThreadId,
  setPrevChat
  } = useContext(MyContext);

  const getAllThreads = async () => {
     try {
        const response = await fetch("http://localhost:8080/api/threads");
        const data = await response.json();
        // console.log("Fetched threads:", data);
        const filteredData = data.map(thread => ({
          threadId: thread.threadId,
          // lastMessage: thread.message[thread.message.length - 1]?.text || "No messages yet",
          title: thread.title
        }));
        // console.log("Filtered threads:", filteredData);
        setThreads(filteredData);
     } catch (error) {
       console.error("Error fetching threads:", error);
     }
  };
  useEffect(() => {
    getAllThreads();
  }, [currThreadId]);

  const createNewChat = async () => {
    setNewChat(true);
    setPrompt("");
    setReply(null);
    setThreadId(uuidv1());
    setPrevChat([]);

  }

  const changeThreadId =  async (threadId) => {
    setThreadId(threadId);
    setNewChat(false);
    try {
      const response = await fetch(`http://localhost:8080/api/threads/${threadId}`);
      const data = await response.json();
      // setPrevChat(data.message);
      setPrevChat(data);
      setNewChat(false);
      setReply(null);
      console.log("Fetched thread data:", data);
    } catch (error) {
      console.error("Error fetching thread data:", error);
    }
  }
 const deleteThread = async (threadId) => {
  try {
    const response = await fetch(`http://localhost:8080/api/threads/${threadId}`, {   method: 'DELETE' });
    const data = await response.json();
    console.log("Deleted thread:", data);
    // Remove the deleted thread from the threads array
    setThreads(threads.filter(thread => thread.threadId !== threadId));
    if (currThreadId === threadId) {
      createNewChat(); // Reset to a new chat if the current thread is deleted
    }
  } catch (error) {
    console.error("Error deleting thread:", error);
  }
 };


  return (
    <section className='section'>
      {/* new chart */}
      <button className='button' onClick={createNewChat}>
        <img src="src/assets/blacklogo.png" alt="New Chart" />
        <span><i className="fa-solid fa-pen-to-square"></i></span>
      </button>

      {/* history */}
      {threads.map((thread) => (
        <div className='history' key={thread.threadId}>
          {/* <img src="src/assets/blacklogo.png" alt="Thread" /> */}
          <span onClick={() => changeThreadId(thread.threadId)}>{thread.title}
            <i className="fa-solid fa-trash" onClick={
              (e)=>{
                e.stopPropagation()//stop event bubling
                deleteThread(thread.threadId);
              }
            }></i>
          </span>
          
        </div>
        
      ))}
      {/* login ,sign in */}
      <div className="sign">
        <p className='signIn'>By Keshav Kumar &hearts;</p>
      </div>
    </section>
  )
}

export default SideBar;
