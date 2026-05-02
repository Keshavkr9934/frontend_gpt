import React from "react";
import "./Chat.css";
import { MyContext } from "./Mycontext.jsx";
import { useContext, useRef, useEffect , useState} from "react";
// react markdown
import ReactMarkdown from "react-markdown";

// rehype highlight 
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/atom-one-dark.css";

function Chat() {
  const { newChat, prevChat , reply} = useContext(MyContext);
  const bottomRef = useRef();
  const [latestReply , setLatestReply] =useState(null);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
     if(reply === null) {
            setLatestReply(null); //prevchat load
            return;
        }
    if (prevChat.length > 0) return; // pehle ke chats par effect nahi lagana

    const content = reply.split(" ");

    let idx= 0;
    const interval = setInterval(()=>{
         setLatestReply(content.slice(0, idx+1).join(" "));

          idx++;
          if(idx >= content.length) clearInterval(interval);
    } , 40);
      return () => clearInterval(interval); // cleanup
  }, [reply, prevChat]);
  return (
    <>
      {newChat && (
        <div className="start">
          <h1>Start a new chat !</h1>
        </div>
      )}
      <div className="chats">
        {prevChat?.slice(0, -1).map((chat, index) => (
          <div
            key={index}
            className={chat.role === "user" ? "userDiv" : "gptDiv"}
          >
            {chat.role === "user" ? (
              <p className="userMessage">{chat.content}</p>
            ) : (
              <ReactMarkdown
               rehypePlugins={[rehypeHighlight]}
               >
                {chat.content}
                </ReactMarkdown>
            )}
          </div>
        ))}
        <div ref={bottomRef}></div>

        {
                    prevChat.length > 0  && (
                        <>
                            {
                                latestReply === null ? (
                                    <div className="gptDiv" key={"non-typing"} >
                                    <ReactMarkdown rehypePlugins={[rehypeHighlight]}>{prevChat[prevChat.length-1].content}</ReactMarkdown>
                                </div>
                                ) : (
                                    <div className="gptDiv" key={"typing"} >
                                     <ReactMarkdown rehypePlugins={[rehypeHighlight]}>{latestReply}</ReactMarkdown>
                                </div>
                                )

                            }
                        </>
                    )
                }
      </div>
    </>
  );
}

export default Chat;
