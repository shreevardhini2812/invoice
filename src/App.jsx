import { useState } from 'react'
import './App.css'
import Clientdetails from './components/Clientdetails'
import Datecomp from './components/Datecomp'
import Footer from './components/Footer'
import Header from './components/Header'
import { Maindetails } from './components/Maindetails'
import Company from './components/Company'
import Tablecomp from './components/Tablecomp'
import Tableform from './components/Tableform'
import html2canvas from 'html2canvas';
// import { jsPDF } from 'jspdf';
import jsPDF from 'jspdf'


function App() {

  const [showinvoice, setshowinvoice] = useState(false);

  const [name, setname] = useState("")
  const [address, setaddress] = useState("")
  const [email, setemail] = useState("")
  const [phone, setphone] = useState("")
  const [bankname, setbankname] = useState("")
  const [bankaccount, setbankaccount] = useState("")
  const [website, setwebsite] = useState("")
  const [company, setcompany] = useState("")

  const [clientname, setclientname] = useState("")
  const [clientaddress, setclientaddress] = useState("")
  const [invoicenumber, setinvoicenumber] = useState("")
  const [invoicedate, setinvoicedate] = useState("")
  // const [note, setnote] = useState("")
  const [description, setdescription] = useState("")
  const [quantity, setquantity] = useState("")
  const [price, setprice] = useState("")
  const [amount, setamount] = useState("")
  const [tax, settax] = useState("")

  const [list, setlist] = useState([])
  const [total, settotal] = useState(0)



  const handleprint = () => {
    window.print();
  }

  const handledownload = () => {
    html2canvas(document.querySelector("#all")).then((canvas)=>{
      const imgdata = canvas.toDataURL("image/png",1.0);
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "pt",
        format:[1200, 750],
        
            });
            pdf.internal.scaleFactor = 1;
            const imgprops = pdf.getImageProperties(imgdata);
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (imgprops.height * pdfWidth)/imgprops.width;
            pdf.addImage(imgdata, "PNG" , 0 ,0 , pdfWidth, pdfHeight);
            pdf.save("invoice.pdf");
    });
    }
  
  return (
    <div id='all'>
    {showinvoice ? 
    <div className='bg-white-300 w-200 h-260 sm:w-150'>
      <Header handleprint={handleprint} handledownload={handledownload}/>
      <Maindetails name={name} address={address} company={company} setcompany={setcompany}/>
      <Clientdetails clientname={clientname} clientaddress={clientaddress} />
      <Datecomp invoicenumber={invoicenumber} invoicedate={invoicedate}/>
      
      
      <hr></hr>
      <Tablecomp tax={tax} settax={settax} total={total} settotal={settotal} list={list} setlist={setlist} description={description} setdescription={setdescription} quantity={quantity} setquantity={setquantity} price={price} setprice={setprice} amount={amount} setamount={setamount} />
      {/* <Notes note={note}/> */}
      <hr/>
      <Footer company={company} address={address} website={website} email={email} phone={phone}/>

      <button className='pt-5' onClick={()=>setshowinvoice(false)}>Edit Information</button>
    </div> : 
    <>
    <h1 className='md:text-black-500 md:font-bold md:text-center md:pl-120 md:p-10 sm:text-center'>Invoice Generator</h1>
    <div className='md:flex md:flex-row gap-5 p-5 flex-wrap bg-gray-300 justify-center items-center relative l-400 w-200 relative md:left-70'>
    

    <div className='flex flex-col gap-5'>
    <label className='font-bold text-xl'>Enter your Name</label>
    <input className='w-50 bg-white' type="text" name="text" id="name" placeholder='Enter your Name' value={name} required onChange={(e)=>setname(e.target.value)}/>
    </div>

    <div className='flex flex-col gap-5'>
    <label className='font-bold text-xl'>Enter your Address</label>
    <input className='w-50 bg-white' type="text" name="text" id="address" placeholder='Enter your Address' value={address} onChange={(e)=>setaddress(e.target.value)}/>
    </div>

    <div className='flex flex-col gap-5'>
    <label className='font-bold text-xl'>Enter your Email</label>
    <input className='w-50 bg-white' type="Email" name='email' id='email' placeholder='Enter your Email' value={email} onChange={(e)=>setemail(e.target.value)}/>
    </div>

    <div className='flex flex-col gap-5'>
    <label className='font-bold text-xl'>Enter your Website</label>
    <input className='w-50 bg-white' type="text" name='website' id='website' placeholder='Enter your Website' value={website} onChange={(e)=>setwebsite(e.target.value)}/>
    </div>
    
    <div className='flex flex-col gap-5'>
    <label className='font-bold text-xl'>Enter your Phone</label>
    <input className='w-50 bg-white' type="number" name='number' id='number' placeholder='Enter your Phone Number' value={phone} onChange={(e)=>setphone(e.target.value)}/>
    </div>

    <div className='flex flex-col gap-5'>
    <label className='font-bold text-xl'>Enter Bank Name</label>
    <input className='w-50 bg-white' type="text" name='bankname' id='bankname' placeholder='Enter Bank Name' value={bankname} onChange={(e)=>setbankname(e.target.value)}/>
    </div>

    <div className='flex flex-col gap-5'>
    <label className='font-bold text-xl'>Enter Bank Account</label>
    <input className='w-50 bg-white' type="text" name='bankaccount' id='bankaccount' placeholder='Enter Bank Account' value={bankaccount} onChange={(e)=>setbankaccount(e.target.value)}/>
    </div>
    
    <div className='flex flex-col gap-5'>
    <label className='font-bold text-xl'>Enter Client Name</label>
    <input className='w-50 bg-white' type="text" name='clientname' id='clientname' placeholder='Enter Client Name' value={clientname} onChange={(e)=>setclientname(e.target.value)}/>
    </div>

      <div className='flex flex-col gap-5'>
     <label className='font-bold text-xl'>Enter Client Address</label>
    <input className='w-50 bg-white' type="text" name='clientadd' id='clientadd' placeholder='Enter Client Address' value={clientaddress} onChange={(e)=>setclientaddress(e.target.value)}/>
    </div>

      <div className='flex flex-col gap-5'>
     <label className='font-bold text-xl'>Enter Invoice Number</label>
    <input className='w-50 bg-white' type="text" name='invoicenumber' id='invoicenumber' placeholder='Enter Invoice Number' value={invoicenumber} onChange={(e)=>setinvoicenumber(e.target.value)}/>
    
    </div>

      <div className='flex flex-col gap-5'>
     <label className='font-bold text-xl'>Enter Invoice Date</label>
    <input className='w-50 bg-white' type="date" name='invoicedate' id='invoicedate' placeholder='Enter Invoice Date' value={invoicedate} onChange={(e)=>setinvoicedate(e.target.value)}/>
      </div>

      <div className='flex flex-col gap-5'>
     <label className='font-bold text-xl'>Enter Company Name</label>
    <input className='w-50 bg-white' type="text" name='companyname' id='companyname' placeholder='Enter Company Name' value={company} onChange={(e)=>setcompany(e.target.value)}/>
      </div>

    <div className='md:font-bold md:text-xl md:flex md:flex-row md:gap-3 text-black md:justify-between md:items-center pt-10 md:w-160'>
    <div>
      <Tableform 
      tax={tax} settax={settax} 
      total={total} settotal={settotal} 
      list={list} setlist={setlist} 
      description={description} setdescription={setdescription} 
      quantity={quantity} setquantity={setquantity} 
      price={price} setprice={setprice} 
      amount={amount} setamount={setamount} />
      <div className='pt-10'>
        
      <button className='text-black pt-10' onClick={()=>setshowinvoice(true)}>Preview Invoice</button></div>
    </div>
    
    
    
    </div>

      {/* <div className='data-des'>
     <label className='text-des'>Enter Notes</label>
    <input type="text-area" name='note' id='note' placeholder='Enter Notes' value={note} onChange={(e)=>setnote(e.target.value)}/>
     </div> */}

    </div>

     

    {/* <button className="btn" onClick={()=>setshowinvoice(true)}>Preview Invoice</button> */}
    </>
    }
    </div>
  )
}

export default App
