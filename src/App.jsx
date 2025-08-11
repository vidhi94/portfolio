import { useState } from 'react'

import Abc from './component/Abc'
import Home from './component/Home'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <Home/> */}
      <Abc/>

    </>
  )
}

export default App
