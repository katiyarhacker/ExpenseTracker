import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteTransaction } from '../redux/transactionSlice';

const TransactionList = () => {
    const transactions=useSelector((state)=>state.transaction.transactions)
    const dispatch=useDispatch()
  return (
    <div className='flex justify-center items-center gap-4 w-[100%] h-[100%] flex-col m-5'>
      {transactions.map((t)=>(
        <div key={t.id} className='flex flex-col w-[50%] border'>
            <p className='px-2'>{t.title}</p>
            <p className='px-2'> {t.title} - ₹{t.amount}</p>
            <button className='bg-red-600 m-3' onClick={() => dispatch(deleteTransaction(t.id))}>
            Delete
          </button>

        </div>
      ))}
    </div>
  )
}

export default TransactionList
