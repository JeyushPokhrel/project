import SignInPopUp from "../pop-up/SignInPopUp"
import LogoutPopUp from "../pop-up/LogoutPopUp"
import { Link } from "react-router-dom"
import { useState, useEffect } from "react"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faScaleBalanced } from "@fortawesome/free-solid-svg-icons";

const Navbar = () => {
  const [showSignIn, setShowSignIn] = useState(false)
  const [showLogout, setShowLogout] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn")

    if (loggedIn === "true") {
      setIsLoggedIn(true)
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn")

    setIsLoggedIn(false)
    setShowLogout(false)
  }

  return (
    <>
      <nav className="bg-[#302623] px-6 py-3 rounded-lg m-4">

        <div className="flex items-center justify-between">

          {/* LEFT */}
          <ul className="flex items-center gap-8 text-[#fefbf8]">

              <Link
    to="/"
    className="flex items-center gap-3"
  >
    <FontAwesomeIcon
      icon={faScaleBalanced}
      className="text-[#c2a878] text-3xl"
    />

    <h1 className="text-2xl font-bold hover:text-[#c69f6f] transition">
      AI Legal Assistant
    </h1>
  </Link>

            <Link
              to="/"
              className="hover:text-[#c69f6f] transition"
            >
              Dashboard
            </Link>

            <Link
              to="/chatbot"
              className="hover:text-[#c69f6f] transition"
            >
              Chatbot
            </Link>

            <Link
              to="/law-explorer"
              className="hover:text-[#c69f6f] transition"
            >
              Law Explorer
            </Link>

            <Link
              to="/documents"
              className="hover:text-[#c69f6f] transition"
            >
              Documents
            </Link>

          </ul>

          {/* RIGHT */}
          {!isLoggedIn ? (
            <button
              className="bg-[#c69f6f] text-[#302623] px-4 py-2 rounded-md hover:bg-[#ebddcd] transition"
              onClick={() => setShowSignIn(true)}
            >
              Sign In
            </button>
          ) : (
            <button
              onClick={() => setShowLogout(true)}
              className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition"
            >
              Logout
            </button>
          )}

        </div>
      </nav>

      {/* SIGNIN POPUP */}
    {showSignIn && (
  <SignInPopUp
    onClose={() => {
      setShowSignIn(false)

      const loggedIn = localStorage.getItem("isLoggedIn")

      if (loggedIn === "true") {
        setIsLoggedIn(true)
      }
    }}
  />
)}

      {/* LOGOUT POPUP */}
      {showLogout && (
        <LogoutPopUp
          onClose={() => setShowLogout(false)}
          onLogout={handleLogout}
        />
      )}
    </>
  )
}

export default Navbar