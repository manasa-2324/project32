import { useEffect, useState } from "react"
import axios from "axios"
import socket from "../socket"
import { useParams } from "react-router-dom"

function ChatWindow() {
  const { sellerId } = useParams()
  const token = localStorage.getItem("token")
  const user = JSON.parse(localStorage.getItem("user"))

  const [chat, setChat] = useState(null)
  const [messages, setMessages] = useState([])
  const [text, setText] = useState("")

  useEffect(() => {
    startChat()
  }, [])

  const startChat = async () => {
    const res = await axios.post(
      `http://localhost:5000/api/chat/start/${sellerId}`,
      {},
      { headers: { Authorization: token } }
    )

    setChat(res.data)

    socket.emit("join_chat", res.data._id)

    // Load old messages
    const msgRes = await axios.get(
      `http://localhost:5000/api/chat/messages/${res.data._id}`,
      { headers: { Authorization: token } }
    )

    setMessages(msgRes.data)
  }

  useEffect(() => {
    socket.emit("register", user._id)

    socket.on("receive_message", (msg) => {
      setMessages(prev => [...prev, msg])
    })

    return () => socket.off("receive_message")
  }, [])

  const sendMessage = () => {
    if (!text) return

    socket.emit("send_message", {
      chatId: chat._id,
      senderId: user._id,
      receiverId: sellerId,
      text
    })

    setText("")
  }

  return (
    <div>
      <h2>Chat</h2>

      {messages.map((m, i) => (
        <div key={i}>
          <b>{m.senderId === user._id ? "Me" : "Seller"}:</b> {m.text}
        </div>
      ))}

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  )
}

export default ChatWindow