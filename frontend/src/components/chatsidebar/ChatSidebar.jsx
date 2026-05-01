const ChatSidebar = ({ history }) => {

  // =========================================
  // CLEAR HISTORY
  // =========================================

  const clearHistory = () => {

    localStorage.removeItem("chatHistory")

    window.location.reload()
  }

  return (

    <div className="
      w-[320px]
      min-h-screen
      bg-[#302623]
      text-white
      p-5
      overflow-y-auto
      border-r
      border-[#4a3b35]
    ">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">

        <h2 className="text-2xl font-bold text-[#c69f6f]">
          History
        </h2>

        {history.length > 0 && (
          <button
            onClick={clearHistory}
            className="
              text-sm
              bg-red-500
              px-3
              py-1
              rounded-md
              hover:bg-red-600
              transition
            "
          >
            Clear
          </button>
        )}

      </div>

      {/* EMPTY */}
      {history.length === 0 ? (

        <p className="text-gray-300 text-sm">
          No history available
        </p>

      ) : (

        <div className="space-y-4">

          {history.map((chat, index) => (

            <div
              key={index}
              className="
                bg-[#3d312d]
                p-4
                rounded-xl
                border
                border-[#5d4a42]
              "
            >

              {/* QUESTION */}
              <p className="
                font-semibold
                text-[#f5e6d3]
                line-clamp-2
              ">
                {chat.question}
              </p>

              {/* CONFIDENCE + TIME */}
              <div className="
                mt-3
                flex
                items-center
                justify-between
              ">

                <span className="text-xs text-[#d6c0a5]">
                  Confidence: {chat.confidence}
                </span>

                <span className="text-xs text-gray-400">
                  {chat.time}
                </span>

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  )
}

export default ChatSidebar