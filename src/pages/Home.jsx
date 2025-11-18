import React from 'react'
import run from '../assets/run.png'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      <div className='w-10/12 mx-auto border border-gray-300 p-6 shadow-md mt-20 rounded-lg'>
        <img src={run} alt="กินกัน" className='block mx-auto w-30 mt-5'/>
        <h1 className='text-2xl font-bold text-center text-black'>
          RUNNING
        </h1>

        <h1 className='font-bold text-3xl text-center mt-15'>Welcome to Myrun</h1>
        
        <h1 className='text-2xl text-center mt-15 mb-15'>Your personer running record.</h1>
        <div className='flex justify-center'>
          <Link to="/show-all-myrun" className='w-60  bg-blue-800 p-3 rounded-md text-white 
                          hover:bg-blue-950 cursor-pointer text-center'>
          เข้าสู่หน้าข้อมูลการวิ่งของฉัน
        </Link>
        </div>
        
      </div>
    </div>
  )
}
