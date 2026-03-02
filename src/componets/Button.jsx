import React from 'react'

const Button = (props,className) => {
  return (
    <button className={`px-3 py-2 rounded-2xl text-white ${props.className}`}>{props.btnTxt}</button>
  )
}

export default Button