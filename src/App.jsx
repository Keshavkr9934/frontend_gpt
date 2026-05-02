import React from 'react';
import SideBar from './SideBar';
import ChatWindow from './ChatWindow';
import './App.css';
import { MyContext } from './Mycontext';
import {v1 as uuidv1} from 'uuid';

function App() {
  const [prompt, setPrompt] = React.useState("");
  const [reply, setReply] = React.useState(null);
  const [threadId, setThreadId] = React.useState(uuidv1());
  const [prevChat, setPrevChat] = React.useState([]);
  const [newChat, setNewChat] = React.useState(true);
  const [threads, setThreads] = React.useState([]);
  const providerValue = {
    prompt,
    setPrompt,
    reply,
    setReply,
    threadId,
    setThreadId,
    prevChat,
    setPrevChat,
    newChat,
    setNewChat
    ,threads,
    setThreads
  };
  return (
    <div className='App'>
    <MyContext.Provider value={providerValue}>
      <SideBar />
      <ChatWindow />
    </MyContext.Provider>
    </div>
  )
}

export default App;
