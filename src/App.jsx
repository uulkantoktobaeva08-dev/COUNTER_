import React, { useState } from 'react'
import ClassCounter from './components/ClassCounter'
import FuncCounter from './components/FuncCounter'

const App = () => {
  const [iskill, setIsKill]=useState(false)
  const changeIsKill=()=>{
    setIsKill(!iskill)
  }
  return (
    <div>
      {!iskill ?  <ClassCounter onChangekill={changeIsKill}/> : <button onClick=
      {changeIsKill}>back</button> }
      {/* <ClassCounter onChangekill={changeIskill}/> */}
      <hr/>
      {!iskill ? <FuncCounter onChangeKill={changeIsKill}/> :<button onClick=
      {changeIsKill}>back</button>}
    </div>
  )
}

export default App