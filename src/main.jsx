import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ThemeContext from './context/ThemeContext.jsx'
import Snowfall from 'react-snowfall'
import { ToastContainer } from 'react-toastify'


createRoot(document.getElementById('root')).render(
  <ThemeContext>
    <App />
    <Snowfall />
    <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
    />
  </ThemeContext>,
)
