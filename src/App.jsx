import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Button from './Components/Counter.jsx'
import Handler from './Components/Handler.jsx'
import FormExample from './Components/Form.jsx'
import ToggleMessage from './Components/ToggleMessage.jsx'
import FetchAPI from './Components/FetchAPI.jsx'
import Kutchbhi from './Components/Kutchbhi.jsx'
import Advancehooks from './Components/Advancehooks.jsx'
import Counter from './Components/Counter.jsx'
import MemoizingCallback from './Components/MemoizingCallback.jsx'
import Memo from './Components/Memo.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    // <>
    //   <div>
    //     <a href="https://vite.dev" target="_blank">
    //       <img src={viteLogo} className="logo" alt="Vite logo" />
    //     </a>
    //     <a href="https://react.dev" target="_blank">
    //       <img src={reactLogo} className="logo react" alt="React logo" />
    //     </a>
    //   </div>
    //   <h1>Vite + React</h1>
    //   <div className="card">
    //     <button onClick={() => setCount((count) => count + 1)}>
    //       count is {count}
    //     </button>
    //     <p>
    //       Edit <code>src/App.jsx</code> and save to test HMR
    //     </p>
    //   </div>
    //   <p className="read-the-docs">
    //     Click on the Vite and React logos to learn more
    //   </p>
    // </>
    // <>
    // <Handler />
    // <FormExample />
    // <ToggleMessage />
    // <Kutchbhi />
    // <FetchAPI />
    // <Advancehooks />
    // <Counter />
    // </>
    <>
    <MemoizingCallback />
    <Memo />
    </>
 

  )
}

export default App
