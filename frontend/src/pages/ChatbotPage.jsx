import { useState, useEffect } from "react"
import axios from "axios"

import Navbar from "../components/navbar/Navbar"
import ChatSidebar from "../components/ChatSidebar/ChatSidebar"
import SignInPopUp from "../components/pop-up/SignInPopUp"

const ChatbotPage = () => {

  // =========================================
  // STATES
  // =========================================

  const [message, setMessage] = useState("")
  const [reply, setReply] = useState("")
  const [loading, setLoading] = useState(false)

  const [chatHistory, setChatHistory] = useState([])

  const [questionCount, setQuestionCount] = useState(0)

  const [showSignIn, setShowSignIn] = useState(false)

  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // =========================================
  // LOAD LOGIN STATUS
  // =========================================

  useEffect(() => {

  const checkLoginStatus = () => {

    const loggedIn =
      localStorage.getItem("isLoggedIn")

    setIsLoggedIn(loggedIn === "true")
  }

  // Initial check
  checkLoginStatus()

  // Listen for storage changes
  window.addEventListener(
    "storage",
    checkLoginStatus
  )

  // Also check every render cycle
  const interval = setInterval(
    checkLoginStatus,
    500
  )

  return () => {

    window.removeEventListener(
      "storage",
      checkLoginStatus
    )

    clearInterval(interval)
  }

}, []);

  // =========================================
  // LOAD CHAT HISTORY
  // =========================================

  useEffect(() => {

    const savedHistory =
      localStorage.getItem("chatHistory")

    if (savedHistory) {
      setChatHistory(JSON.parse(savedHistory))
    }

  }, [])

  // =========================================
  // HANDLE ASK QUESTION
  // =========================================

  const handleAsk = async () => {

    if (!message.trim()) return

    // =========================================
    // LIMIT FOR NON-LOGGED USERS
    // =========================================

    if (!isLoggedIn && questionCount >= 3) {
      setShowSignIn(true)
      return
    }

    try {

      setLoading(true)

      const response = await axios.post(
        "http://127.0.0.1:8000/chat",
        {
          message: message,
        }
      )

      const aiReply = response.data.reply

      setReply(aiReply)

      // =========================================
      // SAVE HISTORY ONLY IF LOGGED IN
      // =========================================

      if (isLoggedIn) {

        const newChat = {
          question: message,
          answer: aiReply,
          confidence: "92%",
          time: new Date().toLocaleTimeString(),
        }

        const updatedHistory = [
          newChat,
          ...chatHistory,
        ]

        setChatHistory(updatedHistory)

        localStorage.setItem(
          "chatHistory",
          JSON.stringify(updatedHistory)
        )
      }

      // =========================================
      // QUESTION LIMIT COUNT
      // =========================================

      if (!isLoggedIn) {
        setQuestionCount(questionCount + 1)
      }

      setMessage("")

    } catch (error) {

      console.log(error)

      setReply("Something went wrong.")

    } finally {

      setLoading(false)
    }
  }

  // =========================================
  // ENTER KEY SUPPORT
  // =========================================

  const handleKeyDown = (e) => {

    if (e.key === "Enter") {
      handleAsk()
    }
  }

  // =========================================
  // UI
  // =========================================

  return (

    <div className="min-h-screen bg-[#1e1917] text-white overflow-x-hidden">

    
     

      {/* MAIN LAYOUT */}
      <div className="flex">

        {/* SIDEBAR */}
        {isLoggedIn && (
          <ChatSidebar history={chatHistory} />
        )}

        {/* CHAT AREA */}
        <div className="flex-1 p-6">

          {/* TITLE */}
          <h1 className="text-4xl font-bold text-[#c2a878] mb-6">
            AI Legal Chatbot
          </h1>

          {/* INPUT BOX */}
          <div className="bg-[#302623] p-6 rounded-2xl shadow-lg">

            <textarea
              value={message}
              onChange={(e) =>
                setMessage(e.target.value)
              }
              onKeyDown={handleKeyDown}
              placeholder="Ask your legal question..."
              className="
                w-full
                h-32
                bg-[#1e1917]
                text-white
                border
                border-[#5c4b3f]
                rounded-xl
                p-4
                outline-none
                resize-none
                focus:border-[#c2a878]
              "
            />

            {/* ASK BUTTON */}
            <button
              onClick={handleAsk}
              disabled={loading}
              className="
                mt-4
                bg-[#c2a878]
                text-[#1e1917]
                px-6
                py-3
                rounded-xl
                font-semibold
                hover:bg-[#d8c39a]
                transition
                disabled:opacity-50
              "
            >
              {loading
                ? "Analyzing..."
                : "Ask AI"}
            </button>

          </div>

          {/* FREE QUESTION COUNTER */}
          {!isLoggedIn && (
            <p className="mt-4 text-sm text-gray-400">
              Free Questions Left:{" "}
              {3 - questionCount}
            </p>
          )}

          {/* RESPONSE */}
          {reply && (

            <div className="
              mt-8
              bg-[#302623]
              p-6
              rounded-2xl
              shadow-lg
              whitespace-pre-wrap
            ">

              <h2 className="text-2xl font-semibold text-[#c2a878] mb-4">
                AI Response
              </h2>

              <p className="text-gray-200 leading-7">
                {reply}
              </p>

            </div>
          )}

        </div>
      </div>

      {/* SIGN IN POPUP */}
      {showSignIn && (
        <SignInPopUp
          onClose={() => {
            setShowSignIn(false)

            const loggedIn =
              localStorage.getItem("isLoggedIn")

            if (loggedIn === "true") {
              setIsLoggedIn(true)
            }
          }}
        />
      )}
    </div>
  )
}

export default ChatbotPage