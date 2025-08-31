import React from 'react'



const Header = ({handleprint , handledownload}) => {

  return (
    <div>
        <div>
        <h2 className='text-black-500 md:size-large md:text-5xl font-bold pt-5 pl-5'>Invoicer</h2>
      </div>

      <div className='flex flex-row gap-2 md:justify-end md:items-end md:relative md:bottom-10 md:right-10'>
            <button className="btn-des" onClick={handleprint}>Print</button>
            <button className="btn-des" onClick={handledownload}>Download</button>
      </div>
    </div>
  )
}

export default Header