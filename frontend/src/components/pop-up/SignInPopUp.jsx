 
import { useState } from "react"
import axios from "axios"
import SignUpPopUp from "./SignUpPopUp"

const SignInPopUp = ({ onClose }) => {
  const [showSignUp, setShowSignUp] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  if (showSignUp) {
    return <SignUpPopUp onClose={onClose} />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError("")

    const email = e.target.email.value
    const password = e.target.password.value

    try {
      setLoading(true)

      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      )

      console.log(response.data)

      // Save login state
      localStorage.setItem("isLoggedIn", "true")

      onClose()

    } catch (err) {

      console.log(err.response?.data)

      setError(
        err.response?.data?.message || "Login failed"
      )

    } finally {

      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">

      <div className="bg-[#1b1b1b] border border-[#2a2a2a] rounded-2xl shadow-2xl p-6 w-[380px] relative">

        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-gray-400 cursor-pointer hover:text-white text-xl transition"
        >
          ✕
        </button>

        {/* TITLE */}

        <h2 className="text-3xl font-bold mb-6 text-center text-[#c2a878]">
          Sign In
        </h2>

        {/* ERROR */}

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-300 text-sm px-3 py-2 rounded-md mb-4">
            {error}
          </div>
        )}

        {/* FORM */}

        <form
          className="flex flex-col gap-5"
          onSubmit={handleSubmit}
        >

          {/* EMAIL */}

          <div>

            <label className="block text-sm mb-2 text-gray-300">
              Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="w-full bg-black text-white border border-[#3a3a3a] rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#c69f6f] focus:border-[#c69f6f] outline-none placeholder-gray-500"
              required
            />

          </div>

          {/* PASSWORD */}

          <div>

            <label className="block text-sm mb-2 text-gray-300">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              className="w-full bg-black text-white border border-[#3a3a3a] rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#c69f6f] focus:border-[#c69f6f] outline-none placeholder-gray-500"
              required
            />

          </div>

          {/* SUBMIT */}

          <button
            type="submit"
            disabled={loading}
            className="bg-[#c69f6f] text-black font-semibold px-4 py-3 rounded-xl hover:bg-[#d8b07d] transition disabled:opacity-50"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>

          {/* SIGNUP */}

          <p className="text-sm text-center text-gray-400">

            Don’t have an account?{" "}

            <button
              type="button"
              className="text-[#c69f6f] hover:underline cursor-pointer"
              onClick={() => setShowSignUp(true)}
            >
              Sign up
            </button>

          </p>

        </form>

      </div>
    </div>
  )
}

export default SignInPopUp
 
