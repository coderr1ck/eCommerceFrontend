import React from 'react'

const FullScreenSection = ({children,style}) => {
  return (
    <section className={`h-screen w-screen ${style ? style : 'flex items-center justify-center overflow-hidden '}`}>
        {children}
    </section>
  )
}

export default FullScreenSection