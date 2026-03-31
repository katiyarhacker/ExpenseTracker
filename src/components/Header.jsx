import React from 'react'
import { useSelector } from 'react-redux'

const Header = () => {

  const transactions = useSelector((state) => state.transaction.transactions)

  const income = transactions
    .filter(t => t.type === "Income")
    .reduce((acc, t) => acc + Number(t.amount), 0)

  const expense = transactions
    .filter(t => t.type === "Expense")
    .reduce((acc, t) => acc + Number(t.amount), 0)

  const balance = income - expense

  return (
    <div className='flex flex-col justify-center items-center m-6 w-[100%] h-[100%]'>
      <div className='flex flex-col gap-3 w-[50%] border text-center h-[200px] items-center justify-center bg-gray-400'>
      <h2 className='text-center '>Balance: ₹{balance}</h2>
      <p className='text-center '>Income: ₹{income}</p>
      <p className='text-center '>Expense: ₹{expense}</p>
      </div>
    </div>
  )
}

export default Header