import React, { useState, useEffect } from 'react'
import stylecard from './Card.module.css'
import Basket from '../Basket/Basket'
import { useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'
import { ClockLoader } from 'react-spinners'


function Card() {

  const [Product, setProduct] = useState([])
  const [Loadding, setLoadding] = useState(true)


  const navigate = useNavigate()

    const Rewind = () => {
      if(window.history.length > 1) {
          navigate(-1)
        } else {
            navigate("/")
        }
    }

    const DeleteALL = () => {
      setLoadding(true)
      localStorage.removeItem('card')
      setProduct([])
      setLoadding(false)
      toast.success('ลบเมณูทั้งหมดแล้ว')
    }

    const DeleteMenu = (id) => {
      setLoadding(true)
      const menu = JSON.parse(localStorage.getItem('card') || '[]')
      const newmenu = menu.filter((i) => i.index !== id)
      localStorage.setItem('card', JSON.stringify(newmenu))

      setProduct(newmenu)
      setLoadding(false)
      toast.success('ลบเมณูแล้ว')
    }

  useEffect(() => {
    const product = JSON.parse(localStorage.getItem('card')) || []
    console.log(product)
    setLoadding(false)
    setProduct(product)
  }, [])

  return (
    <>
            {Loadding && (
                <div className="loadding">
                    <ClockLoader color="#fff"/>
                    <h1>loading...</h1>
                </div>
            )}
    <ToastContainer/>
      <div className={stylecard.nav}>
          <img src="/bangbaimai_store.png" onClick={Rewind}/>
        </div>
      <div className={stylecard.container}>
        <div className={stylecard.content}>
        {Product.length > 0 ? (
          Product.map((r, index) => {
          return (
            <div className={stylecard.box}>
              <img src={r.image} />
              <h3>{r.menu}</h3>
              <p>{r.price} ฿</p>
              <button onClick={() => DeleteMenu(r.index)}>ลบ</button>
            </div>
          )
          
        })
        ) : (
          <div className={stylecard.noData}>
            <h1>ตะกร้าว่าง</h1>
          </div>
        )}
        <div className={stylecard.btn}>
          <div className={stylecard.price}>
            <h1>รายการทั้งหมด</h1>
            <h1>{Product.length}</h1>
            <h1>เมณู</h1>
            <h1>ราคา</h1>
            <h1>{Product.reduce((r, item) => r + Number(item.price), 0)}</h1>
            <h1>บาท</h1>
          </div>
          <button>สั่งอาหาร</button>
          <button onClick={DeleteALL}>ลบรายการทั้งหมด</button>
        </div>
        </div>
      </div>
    </>
  )
}

export default Card