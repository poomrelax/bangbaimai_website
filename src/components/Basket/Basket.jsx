import React, { useState, useEffect } from 'react'
import basketstyle from './Basket.module.css'
import { SlBasket } from "react-icons/sl";

function Basket() {
  return (
    <>
        <div className={basketstyle.nav}>
            <img src="/bangbaimai_store.png"/>
            <div className={basketstyle.basket}>
                <SlBasket size={25} color='#fff'/>
                <p>10</p>
            </div>
        </div>
    </>
  )
}

export default Basket