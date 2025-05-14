import React from 'react'

const Button = ({isActive,text,icon,style,onClick}) => {
  return (isActive && <button onClick={onClick} className={`cursor-pointer flex flex-row items-center justify-center gap-1 ${style}`}>{text}{icon}</button>)
}

export default Button