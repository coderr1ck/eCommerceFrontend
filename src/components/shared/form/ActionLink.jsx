import React from 'react'
import { Link } from 'react-router-dom'

const ActionLink = ({text,leftIcon,rightIcon,link,element}) => {
  return (
    <Link to={link} className='flex items-center justify-center gap-2 '>
    {leftIcon && leftIcon}  
    {text && <div className='font-semibold hover:opacity-60'>{text}</div>}
    {element && element}
    {rightIcon && rightIcon}
    </Link>
  )
}

export default ActionLink