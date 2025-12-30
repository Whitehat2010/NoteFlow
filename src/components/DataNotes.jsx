import React from 'react'

const DataNotes = (e) => {
  console.log(e);
  
  return (
    <div className='p-4 bg-blue-800 min-w-75 rounded-2xl'>
      <h1>Task Heading</h1>
      <p>{e.heading}</p>
      <h1>Your Task</h1>
      <p>{e.task}</p>
    </div>
  )
}

export default DataNotes
