import { useEffect, useRef, useState } from "react"


function App() {
  const [messages, setMessages] = useState(["hi there", "Welcome you all"]);
  const wsRef = useRef();

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");
    ws.onmessage = (event) => {
      setMessages(m => [...m, event.data]);
    }
    wsRef.current = ws;

    ws.onopen = () => {
      ws.send(JSON.stringify({
        type: "join",
        payload: {
          roomId: "red"
        }
      }))
    }
  },[])

  return (
    <div className="w-screeen h-screen flex justify-center items-center">
    <div className="flex-col items-end justify-end bg-black rounded-2xl w-1/2 h-3/4 text-white [sm:text-sm w-1/2 h-1/2] [md:text-xl w-1/2 h-1/2] lg-w-1/3 h-[90%] ">
     <div className="h-[70vh] p-10">
     {messages.map(message => <span className="flex md:w-3xs m-3 bg-white p-2 text-black rounded-2xl">{message}</span>)}
     </div>
     <div className="p-2 m-5 flex justify-between rounded-3xl border-2">
      <input id="message" className="w-full m-2" type="text" placeholder="send message"/>
      <button onClick={() => {
        console.log("button clicked")
        const message = document.getElementById("message") as HTMLInputElement;
        wsRef.current.send(JSON.stringify({
          type: "chat",
          payload: {
            message: message.value
          }
        })
      )
      message.value = "";
      }}className="bg-white text-black text-sm rounded-full p-1">Send</button>
     </div>
    </div>
    </div>
  )
}

export default App
