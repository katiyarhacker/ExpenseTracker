import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { addTransaction } from '../redux/transactionSlice';

const TransactionForm = () => {
     const [title, setTitle] = useState('')
    const [amount,setAmount]=useState('');
    const [type,setType]=useState('expense');
    const dispatch=useDispatch()

    const handleSubmit=(e)=>{
        e.preventDefault()

        const transaction={
            id:Date.now(),
            title,
            amount,
            type
        }
        dispatch(addTransaction(transaction))
        setTitle('');
        setAmount('');

    }
    
  return (
    <div className='flex justify-center items-center w-[100%] h-[100%] h-[30%] mt-7'>
       <form onSubmit={handleSubmit} className='flex flex-col  border w-[50%]'>
        <h2 className='text-center mt-2 text-bold'>Transaction Form</h2>
      <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder='enter title' className='border m-5 p-1 rounded'/>
      <input value={amount} onChange={(e)=>setAmount(e.target.value)} placeholder='enter amount' className='border m-5 p-1 rounded' />
      
      <select onChange={(e)=>setType(e.target.value)} className='border m-5 p-1 rounded'>
        <option>Expense</option>
        <option>Income</option>
      </select>

      <button className='border bg-green-500 p-1 m-3'>Add</button>
    </form>
    </div>
  )
}

export default TransactionForm
