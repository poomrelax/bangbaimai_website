import React, { useState, useEffect } from 'react'
import basketstyle from './Basket.module.css'
import { SlBasket } from "react-icons/sl";
import { useNavigate } from 'react-router-dom';

function Basket({ data }) {
  const [Length, setLength] = useState(0)

  const navigate = useNavigate()

  useEffect(() => {
    setLength(data.length)
  }, [data])

  return (
    <div className={basketstyle.nav}>
        <img src="/bangbaimai_store.png" alt="store"/>
        <div className={basketstyle.basket} onClick={() => navigate('/card')}>
            <SlBasket size={25} color='#fff' />
            <p>{Length}</p>
        </div>
    </div>
  )
}

export default Basket
