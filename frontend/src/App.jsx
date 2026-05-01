import Navbar from "./components/navbar/Navbar"
import AppRoutes from "./routes/AppRoutes"

const App = () => {
  return (
    <div  className="min-h-screen w-full overflow-x-hidden">
     <Navbar />
    <AppRoutes /> 

    </div>
  )
}

export default App
