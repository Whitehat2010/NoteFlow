import React from 'react'

const DataNotes = (e) => {
 
  
  return (
    <div className=' bg-[#b0b0b0] max-w-[calc(100%-70px)] rounded-2xl mt-4 m-auto p-4'>

      <h4 className='font-semibold text-3xl text-center'>{e.heading}</h4>

      <p className='font-medium text-2xl h-full wrap-anywhere'>{e.task}</p>
    </div>
  )
}

export default DataNotes
