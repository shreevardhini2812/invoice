import React, { useState } from 'react'
import { useEffect } from 'react'
import {v4 as uuidv4} from "uuid"
import { MdDelete } from "react-icons/md";
import { MdModeEdit } from "react-icons/md";


const Tableform = ({tax,settax, total, settotal, list, setlist, description, setdescription, quantity, setquantity, price, setprice, amount, setamount}) => {
  
const [edit, setedit] = useState(false)
const handlesubmit = (e) =>{
    e.preventDefault()
  if(!description || !quantity || !price){
    alert("Please fill all inputs")
  }
  else{
    const newitems = {
      id: uuidv4(),
      description,
      quantity,
      price,
      tax,
      amount,
    }
    setdescription("")
    setquantity("")
    setprice("")
    settax("")
    setamount("")
    setlist([...list, newitems])
    setedit(false)

}
}

  
  useEffect(()=>{
    const calculateAmount = () => {
    setamount (quantity * price)
  }
  calculateAmount(amount)
  },[amount, price, quantity, setamount, tax])


  
  useEffect(()=>{
    let rows = document.querySelectorAll(".amount")
  let sum = 0

  for(let i=0; i<rows.length;i++)
  {
    if(rows[i].className === "amount")
    {
      sum += isNaN(rows[i].innerHTML) ? 0 : parseInt(rows[i].innerHTML)
      settotal(sum)
    }
  }
  })

  //edit
    const editrow = (id) => {
    const editrows = list.find((row)=>row.id === id)
    setlist(list.filter((row) => row.id !== id))
    setedit(true)
    setdescription(editrows.description)
    setquantity(editrows.quantity)
    setprice(editrows.price)
    settax(editrows.tax)
  

  }

  //delete
  const deleterow = (id) => {
    setlist(list.filter((row) => row.id !== id))
    settotal(amount)
  }

    return (
      <>
    <form onSubmit={handlesubmit}>
    <div className='md:flex md:flex-col md:gap-5'>

      <div className='md:flex md:flex-row md:gap-10 sm:flex sm:flex-col sm:gap-5'>
    <label>Item Description</label>
    <input className='bg-white' type='text' name='description' placeholder='Item Description' value={description} onChange={(e)=>setdescription(e.target.value)}/>
    </div>

    <div className='md:flex md:flex-row md:gap-29 sm:flex sm:flex-col '>
    <label>Quantity</label>
    <input className='bg-white' type='text' name='quantity' placeholder='quantity' value={quantity} onChange={(e)=>setquantity(e.target.value)}/>
    </div>

    <div className='md:flex md:flex-row md:gap-38 sm:flex sm:flex-col'>
    <label>Price</label>
    <input className='bg-white' type='text' name='price' placeholder='price' value={price} onChange={(e)=>setprice(e.target.value)}/>
    </div>

    

    </div>

  <div className='md:pt-5 md:flex md:flex-row md:gap-42 sm:flex sm:flex-col'>
    <label>Tax</label>
    <input className='bg-white' type='text' name='tax' placeholder='tax' value={tax} onChange={(e)=>settax(e.target.value)}/>
    </div>

    <div className='pt-10 flex flex-row'>
    <label>Amount : </label>
    {/* <input type='text' name='amount' placeholder='amount' value={amount} onChange={(e)=>setamount(e.target.value)}/> */}
    <p className='amt-des'>{amount}</p>
    </div>


    <div className='pt-5 pb-10'>
    <button type='submit' >Add Item</button>
    </div>


    </form>

    
      <table className='md:w-180'>
        <thead>
          <tr>
            <td>Description</td>
            <td>Quantity</td>
            <td>Price</td>
            <td>Tax(%)</td>
            <td>Amount</td>
            
          </tr>
        </thead>
      
      {list.map(({id, description, price, quantity, amount, tax}) => (
        <React.Fragment key={id}>
        <tbody>
          <tr>
        
          
          <td>{description}</td>
          <td>{quantity}</td>
          <td>{price}</td>
          <td>{quantity * tax}</td>
          <td className='amount'>{amount + (quantity * tax * amount)/100}</td>

          <div className='md:flex md:flex-row gap-1'> 
             <td><button onClick={() => deleterow(id)}><MdDelete /></button></td>
          <td><button onClick={() => editrow(id)}><MdModeEdit edit={edit}/></button></td>
        
          
        </div>

        </tr>
       
        </tbody>
        </React.Fragment>
      

      ))}
      </table>
     
      <h3 className='text-black'>Total : {total}</h3>
      
      

   
    </>
  )
  
}

export default Tableform