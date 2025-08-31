import React from 'react'

const Footer = ({email, website, phone, address, company}) => {
  return (
    <div>
        <div className='md:flex md:flex-row md:justify-between md:flex-wrap gap-5 pt-10 pl-5 pr-10 sm:flex-col'>

        <div className='text-black font-bold'>Company Name: {company}</div>

        <div className='text-black font-bold'>Address: {address}</div>
       
       <div className='text-black font-bold'>Phone No: {phone}</div>

        
        <div className='text-black font-bold'>Email: {email}</div>
       
        
        <div className='text-black font-bold'>Website: {website}</div>
      </div>
    </div>
  )
}

export default Footer