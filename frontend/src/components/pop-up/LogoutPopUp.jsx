const LogoutPopUp = ({ onClose, onLogout }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">

      
      <div className="bg-white rounded-xl shadow-lg p-6 w-[320px] relative">

        
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-gray-500 hover:text-black text-xl"
        >
          ✕
        </button>

        <h2 className="text-2xl font-semibold text-center text-[#302623] mb-4">
          Logout
        </h2>

        <p className="text-center text-[#543e33] mb-6">
          Are you sure you want to logout?
        </p>

        <div className="flex justify-center gap-4">

           
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md border border-[#c69f6f] text-[#302623] hover:bg-[#ebddcd] transition"
          >
            Cancel
          </button>

           
          <button
            onClick={onLogout}
            className="px-4 py-2 rounded-md bg-red-500 text-white hover:bg-red-600 transition"
          >
            Logout
          </button>

        </div>

      </div>
    </div>
  )
}

export default LogoutPopUp