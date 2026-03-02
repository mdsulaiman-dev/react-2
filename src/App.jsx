import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Hadding from './componets/Hadding'
import Button from './componets/Button'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Hadding text={"sayem"}/>
   
    <Button className={"underline border-3 border-red-500 bg-blue-500 "} btnTxt={"Send Me"}/>
    <Button className={"bg-red-500"}  btnTxt={"signup"}/>
    <Button className={"bg-green-500"}  btnTxt={"login"}/>


    </>
  )
}

export default App
