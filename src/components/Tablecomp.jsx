import React from 'react'
import Tableform from './Tableform'

const tablecomp = ({list, total}) => {
  return (
    <>
    <div className='flex flex-row justify-between items-center p-3 md:pl-30'>
      
      <table>
              <thead>
                <tr>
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
                <tr> 
              
                
                <td className='text-l text-black '>{description}</td>
                <td className='text-l text-black'>{quantity}</td>
                <td className='text-l text-black'>{price}</td>
                <td className='text-l text-black'>{tax*quantity}</td>
                <td className='text-l text-black'>{amount + (quantity * tax * amount)/100}</td>
              
              </tr>
              </tbody>
              </React.Fragment>
            
      
            ))}
            </table>
            {/* <h3 className='text-xl font-bold md:justify-end md:items-end md:text-end pr-40 pt-20 '>Total : {total}</h3> */}
        
    </div>
    <h3 className='text-xl font-bold md:justify-end md:items-end md:text-end pr-75 pb-5 '>Total : {total}</h3>
    </>
  )
}

export default tablecomp