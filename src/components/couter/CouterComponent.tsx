"use client"

import React from 'react'
import { useAppSelector, useAppDispatch } from '../../redux/hook'

import { decrement, increment } from '../../redux/features/couter/counterSlice'

export default function CouterComponent() {
   const dispatch = useAppDispatch()
  return (
    <section>
        <button className='bg-blue-400 rounded-2xl p-4 m-4' onClick={()=> dispatch(increment())}>
            Increment
        </button>
        <button className='bg-red-400 rounded-2xl p-4 m-4' onClick={()=> dispatch(decrement())}>
            Decrement
        </button>
    </section>
  )
}
