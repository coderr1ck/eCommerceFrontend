import React from 'react'

const DaisyDropdown = ({triggerTab,triggerCss,DropdownTabs=[]}) => {
  return (
    <div className="dropdown dropdown-hover dropdown-end">
  <div tabIndex={0} role="button" className="m-1 p-0 btn border-emerald-300 bg-emerald-300 btn-ghost">{triggerTab}</div>
  <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-40 p-2 shadow-sm">
   {DropdownTabs.map((tab,i)=>{
            return <li key={i}>{tab}</li>
          })}
  </ul>
</div>
  )
}

export default DaisyDropdown