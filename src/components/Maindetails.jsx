import React from 'react'
import Header from './Header'

export const Maindetails = ({name, address,company}) => {
  return (
    <div>
      <h2 className='md:text-2xl font-bold pl-5'>From</h2>
        <div className='pb-10 text-black md:text-2xl pl-5 p-5'>
          {/* <h2>From</h2> */}
        <div>{name}</div>
        <div>{company}</div>
        <div>{address}</div>
      </div>
    </div>
  )
}
