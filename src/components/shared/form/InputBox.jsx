import React from 'react'

const InputBox = ({props,stateUpdater,stateData,errorState,errorUpdater}) => {
  if(!props || !stateData || !stateUpdater || !errorState) return null;
  return (
    <>
     <div className="flex flex-col items-left mt-4 ">
     <label className='font-semibold' htmlFor={props?.id} >{props?.label} </label>
     <input id={props?.id} 
     name={props?.name} 
     placeholder={props?.placeholder} 
     className={`pl-2 border-1 p-1 rounded-md outline-none focus:border-black/40 ${errorState[props?.name] ? 'border-red-400':' border-gray-200'}`} 
     type={props?.type} 
     value={stateData[props?.name]} 
     onChange={(e)=>{
            stateUpdater({...stateData,[props?.name] : e.target.value})
            errorUpdater({...errorState,[props?.name] : ''})
            }}/>
     <div className='text-red-400 text-xs'>{errorState[props?.name] && errorState[props?.name]}</div>
     </div>
    </>
  )
}

export default InputBox