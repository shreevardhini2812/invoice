import React from 'react'

const Datecomp = ({invoicenumber, invoicedate}) => {


  
  return (
    <div>
        
          <h2 className='md:text-2xl font-bold pl-5'>Invoice Details</h2>
          <div className='md:text-xl text-black pl-5 p-5'>
        <div>Invoice Number : {invoicenumber}</div>
        <div>Invoice Date : {invoicedate}</div>
      </div>
    </div>
  )
}

export default Datecomp