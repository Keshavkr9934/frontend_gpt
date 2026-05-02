
import { useEffect } from "react";
import Chat from "./Chat.jsx";
import "./chatwindow.css"
import { MyContext } from "./Mycontext.jsx";
import {  useContext, useState } from "react";
import {ScaleLoader} from "react-spinners";

export default function ChatWindow() {
  const {prompt, setPrompt, reply , setReply , threadId, setThreadId, prevChat, setPrevChat} = useContext(MyContext);
  const [loading, setLoading] = useState(false);
  // const getreply = async () => {
  //   setLoading(true);
  //   try {

  //     const option = {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({ 
  //         message: prompt,
  //         threadId : threadId 
  //       }),

  //     }
  //     const response = await fetch("http://localhost:8080/api/chat", option);
  //     const data = await response.json();
  //     console.log("Reply from backend:", data.reply);
  //     // setLoading(false);
  //     setReply(data.reply);
  //     // setPrevChat((prev) => [...prevChat, { role: "user", content: prompt }, { role: "assistant", content: data.reply }]);
  //     // setPrompt("");
  //   } catch (error) {
  //     console.error("Error fetching reply:", error);
  //   }
  //   setLoading(false);
  // };
  const getreply = async () => {
  if (!prompt.trim()) return;

  // 🔹 User message turant show karo
  setPrevChat((prev) => [
    ...prev,
    { role: "user", content: prompt }
  ]);

  setLoading(true);

  try {
    const option = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ 
        message: prompt,
        threadId: threadId 
      }),
    };

    const response = await fetch("http://localhost:8080/api/chat", option);
    const data = await response.json();

    // 🔹 AI reply add karo
    setPrevChat((prev) => [
      ...prev,
      { role: "assistant", content: data.reply }
    ]);

    setReply(data.reply);

  } catch (error) {
    console.error("Error fetching reply:", error);
  }

  setPrompt("");
  setLoading(false);
};
  
  // useEffect(() => {
  //   if (prompt && reply) {
  //     setPrevChat((prev) => [...prevChat, { role: "user", content: prompt }, { role: "assistant", content: reply }]);
  //   }
  //   setPrompt("");
  // }, [reply]);
  useEffect(() => {
  if (prompt && reply) {
    setPrevChat((prev) => [
      ...prev,   // ✅ correct
      { role: "user", content: prompt },
      { role: "assistant", content: reply }
    ]);
  }
  setPrompt("");
}, [reply]);

  return (
    <div className="chatwindow">
      {/* Navbar */}
      <div className="navbar">
        <div className="logo">SigmaGPT</div>

        <div className="userIcon">
          <i className="fa-solid fa-user"></i>
        </div>
      </div>

      {/* Chat area */}
      <div className="chatArea">
        <Chat />
      </div>

      {/* Input box */}
      <ScaleLoader color="#fff" loading={loading} cssOverride={{ display: "block", margin: "0 auto" }} size={150}>

      </ScaleLoader>
      <div className="inputArea">
        <div className="input">
          <input value={prompt} onChange={(e) => setPrompt(e.target.value)}  onKeyDown={(e)=> e.key ==='Enter'?getreply() :''} type="text" placeholder="Type your message..." />
          <button onClick = {getreply}><i className ="fa-sharp fa-solid fa-paper-plane"></i></button>
        </div>

        <div>
          <p>
            SigmaGPT can make mistakes. Check important info. See Cookie
            Preferences.
          </p>
        </div>
      </div>
    </div>
  );
}

