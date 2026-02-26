import { useContext } from 'react'
import Home from './Home'
import ThemeContext from './contexts/ThemeContext'

const App = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      style={{
        background: theme === "light" ? "#fff" : "#000",
        color: theme === "light" ? "#000" : "#fff"
      }}
      className='w-screen h-screen  flex items-center justify-center'>
      <Home />
    </div>
  )
}

export default App