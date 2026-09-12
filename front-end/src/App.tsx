import { RouterProvider } from "react-router-dom"
import { router } from "./routes"
import { Toaster } from "sonner"


const App = () => {
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>

      
    </div>
  )
}

export default App
