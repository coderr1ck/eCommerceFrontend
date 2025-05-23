import React from 'react'
import Loader from './SpinningLoader'
const Button = ({text ="Default",type,status,beforeIcon,style,onClickHandler}) => {

  if(typeof onClickHandler !== 'function'){
    onClickHandler = ()=>console.log(`${text} BUTTON onClickHandler is not a function`);
  }
  // we can also have style considerations and loader components as per our needs
  return ( 
    <button onClick={onClickHandler} className={`block ${style ? `${style} text-black`:'bg-black text-white'} rounded-md px-4 py-2 my-5 cursor-pointer `} type={type ? type:'button'} >
      <div className='flex flex-row items-center justify-center gap-2'>
      {(beforeIcon) && beforeIcon }
      {(status) ? <Loader/> : <div>{text}</div>}
      </div>
      </button>
  )
}

export default Button