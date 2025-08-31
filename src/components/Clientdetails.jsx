import React from 'react'

const Clientdetails = ({clientname,clientaddress}) => {
  return (
    <div>
        <h2 className='md:text-2xl font-bold pl-5'>Bill To</h2>
        <div className='text-black md:text-2xl pb-8 pl-5 p-5'>
        <div>{clientname}</div>
        <div>{clientaddress}</div>
        </div>
      
    </div>
  )
}

export default Clientdetails