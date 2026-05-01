import { useState } from "react"
import axios from "axios"

const SignUpPopUp = ({ onClose }) => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError("")

    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    try {
      setLoading(true)

      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name,
          email,
          password,
          confirmPassword,
        }
      )

      console.log(response.data)

      localStorage.setItem("isLoggedIn", "true")

      onClose()

    } catch (err) {

      setError(
        err.response?.data?.message || "Registration failed"
      )

    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">

      <div className="bg-white rounded-xl shadow-lg p-6 w-[350px] relative">

        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-gray-500 cursor-pointer hover:text-black text-xl"
        >
          ✕
        </button>

        {/* TITLE */}
        <h2 className="text-2xl font-semibold mb-4 text-center text-[#302623]">
          Sign Up
        </h2>

        {/* ERROR */}
        {error && (
          <div className="bg-red-100 text-red-600 text-sm px-3 py-2 rounded-md mb-3">
            {error}
          </div>
        )}

        {/* FORM */}
        <form
          className="flex flex-col gap-3"
          onSubmit={handleSubmit}
        >

          {/* NAME */}
          <div>
            <label className="block text-sm mb-1 text-[#302623]">
              Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-md px-3 py-2 text-[#302623] bg-white focus:ring-2 focus:ring-[#c69f6f] outline-none"
              required
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="block text-sm mb-1 text-[#302623]">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-md px-3 py-2 text-[#302623] bg-white focus:ring-2 focus:ring-[#c69f6f] outline-none"
              required
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-sm mb-1 text-[#302623]">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-md px-3 py-2 text-[#302623] bg-white focus:ring-2 focus:ring-[#c69f6f] outline-none"
              required
            />
          </div>

          {/* CONFIRM PASSWORD */}
          <div>
            <label className="block text-sm mb-1 text-[#302623]">
              Confirm Password
            </label>

            <input
              type="password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
              className="w-full border rounded-md px-3 py-2 text-[#302623] bg-white focus:ring-2 focus:ring-[#c69f6f] outline-none"
              required
            />
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="bg-[#c69f6f] text-[#302623] px-4 py-2 rounded-md hover:bg-[#ebddcd] transition disabled:opacity-50"
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>

        </form>
      </div>
    </div>
  )
}

export default SignUpPopUp