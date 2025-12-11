import React, { useState, useEffect } from 'react'
import styleAdd from './Add.module.css'
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import api_ from '../../../../url_data.json'
import { toast, ToastContainer } from 'react-toastify';
import { ClockLoader } from 'react-spinners'
import axios from 'axios';



function Add() {

  const [MenuName, setMenuName] = useState("")
  const [Price, setPrice] = useState("")
  const [Image, setImage] = useState(null)
  const [loadding, setloadding] = useState(false)

  const navigate = useNavigate()
  const api = api_.url_api + "bangbaimai/"
  const _Token = localStorage.getItem('_TokenId')

  const submit = (e) => {
    e.preventDefault()
    setloadding(true)

    // console.log(MenuName, Price, Image)

    if(MenuName == ""){
      toast.warning('โปรดใส่ชื่อเมณู / please enter menu name')
      setloadding(false)
    }else if(Price == "") {
      toast.warning('โปรดใส่ราคา / please enter menu price')
      setloadding(false)
    }else if(Image == null) {
      toast.warning('โปรดใส่รูปภาพเมณู / please enter menu image')
      setloadding(false)
    }else{
      const data = new FormData()
      data.append("id", _Token)
      data.append("image", Image)
      data.append("price", Price)
      data.append("menu", MenuName)

      axios.post(api + 'addmenu', data, {
          headers: {
            "Content-Type": "multipart/form-data"
          }
      }).then(r => {
        setloadding(false)
        toast.success('เพิ่มเมณูสำเร็จ / add menu success')
        setTimeout(() => {
          navigate('/setting-shope')
        }, 1500)
      })
    }

  }


  return (
    <>
    {loadding && (
      <div style={{position: 'fixed', width: '100%', height: '100%', top: 0, zIndex: 9999, background: 'rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: '#fff', fontFamily: '"Playpen Sans Thai", cursive'}}>
        <ClockLoader color="#fff"/>
        <h1 style={{marginTop: '1rem'}}>loadding...</h1>
      </div>
    )}

    <ToastContainer/>
    <div className={styleAdd.content}>
      <div className={styleAdd.menu_container}>
          <FaArrowLeft size={20} onClick={() => navigate('/setting-shope')} style={{cursor: 'pointer'}}/>
          <h2 className={styleAdd.menu_header}>เพิ่มอาหาร / ADD MENU</h2>
        
          <form className={styleAdd.menu_form} onSubmit={submit}>
            
              <label >ชื่อเมนู / menu name</label>
              <input type="text" placeholder='ชื่อเมนู / menu name'   onChange={(r) => setMenuName(r.target.value)} />
              <label >ราคา / price</label>
              <input type="number" placeholder='ราคา / price' min="0" step="0.01"  onChange={(r) => setPrice(r.target.value)} />


              <label >รูปภาพเมนู / menu image</label>
                  <input  type="file" className={styleAdd.file_input} placeholder='รูปภาพเมนู / menu image' onChange={(r) => setImage(r.target.files[0])}  />
              <button type="submit" className={styleAdd.add_button}>เพิ่มอาหาร / ADD MENU</button>
          </form>
      </div>
    </div>

    </>
  )
}

export default Add