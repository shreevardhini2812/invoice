import React from 'react'
import Tableform from './Tableform'

const tablecomp = ({list, total}) => {
  return (
    <div>
      
      <table className='w-180 p-5'>
              <thead>
                <tr className='flex flex-row gap-2 md:justify-between md:p-2'>
                  <td className='font-bold md:text-xl'>Description</td>
                  <td className='font-bold md:text-xl'>Quantity</td>
                  <td className='font-bold md:text-xl'>Price</td>
                  <td className='font-bold md:text-xl'>Tax</td>
                  <td className='font-bold md:text-xl'>Amount</td>
                </tr>
              </thead>

              
                

            {list.map(({id, description, price, quantity, tax, amount}) => (
              <React.Fragment key={id}>
              <tbody>
                <tr className='flex flex-row gap-2 md:justify-between md:p-2'> 
              
                
                <td className='text-xl text-black'>{description}</td>
                <td className='text-xl text-black'>{quantity}</td>
                <td className='text-xl text-black'>{price}</td>
                <td className='text-xl text-black'>{tax*quantity}</td>
                <td className='text-xl text-black'>{amount + (quantity * tax * amount)/100}</td>
              
              </tr>
              </tbody>
              </React.Fragment>
            
      
            ))}
            </table>
            <h2 className='text-xl font-bold md:justify-end md:items-end md:text-end pr-20 pt-10 pb-10'>Total : {total}</h2>
        
    </div>
  )
}

export default tablecomp