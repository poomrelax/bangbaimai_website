import React, { useState, useEffect } from 'react';
import styleOrder from './Order.module.css'
import { useNavigate } from 'react-router-dom';

function Order() {

    const navigate = useNavigate()

    const Rewind = () => {
      if(window.history.length > 1) {
          navigate(-1)
        } else {
            navigate("/")
        }
    }

  return (
    <div className={styleOrder.nav}>
        <img src="/bangbaimai_store.png" onClick={Rewind}/>
    </div>
  );
}

export default Order;
