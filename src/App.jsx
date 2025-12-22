import React, { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Nav from './components/Nav/Nav'
import axios from 'axios'
import api_ from '../url_data.json'
import { ClockLoader } from 'react-spinners'
import { useNavigate } from 'react-router-dom'
import { FaArrowLeft } from "react-icons/fa";
import { RiUserSettingsLine } from "react-icons/ri"; //userSetting
import { IoReceiptOutline } from "react-icons/io5"; //OrDer
import { IoMdPower } from "react-icons/io"; //logout
import { TbBrandShopee } from "react-icons/tb"; //shope
import { SlBasket } from "react-icons/sl";

function App() {

  const [NavD, setNavD] = useState("ร้านค้าทั้งหมด")
  const  [Data, setdata] = useState([])
  const  [loadding, setloadding] = useState(true)
  const [OpenSetting, setOpenSetting] = useState(false)
  const [StatusUser, setStatusUser] = useState("")

  const api = api_.url_api + "bangbaimai/"
  const navigate = useNavigate()
  const token = localStorage.getItem('_TokenId')

  const sendDataNav = async (r) => {
    // setNavD(r)
    if(r == 'open') {
        getdata_open()
    }else if(r == 'all') {
      getdata()
    }else if(r == 'open-setting') {
      setOpenSetting(!OpenSetting)
    }
  }

  const checkuesr = async() => {
    const data = {token: token}

    await axios.post(api + 'checkuser', data).then(r => {
      // console.log(r.data.statusUser)
      setStatusUser(r.data.statusUser)
    })
  }

  const getdata = async () => {
    setloadding(true)
    try{
      await axios.get(api + "store-all").then(r => {
      // console.log(r.data)
      setdata(r.data)
      // console.log(Data)
    })
    }catch(err) {
      console.log(err)
    }finally{
      setloadding(false)
    }
  }
  const getdata_open = async () => {
    setloadding(true)
    try{
      await axios.get(api + "store-open").then(r => {
      // console.log(r.data)
      setdata(r.data)
      // console.log(Data)
    })
    }catch(err) {
      console.log(err)
    }finally{
      setloadding(false)
    }
  }

  useEffect(() =>{
    getdata()
    checkuesr()
  }, [])

  return (
    <>
    {loadding && (
      <div style={{position: 'fixed', width: '100%', height: '100%', top: 0, zIndex: 9999, background: 'rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: '#fff', fontFamily: '"Playpen Sans Thai", cursive'}}>
        <ClockLoader color="#fff"/>
        <h1 style={{marginTop: '1rem'}}>loadding...</h1>
      </div>
    )}
      <div className={`setting ${OpenSetting ? 'open-setting' : ''}`}>
        <button onClick={() => setOpenSetting(false)}><FaArrowLeft size={20}/></button>
        <div className="menu">
        <div className="profile">
          <img src="/user.png"/>
        </div>
          <div className="list">
              {/* <p><RiUserSettingsLine/> ตั้งค่าบัญชี</p> */}
              
            {StatusUser == 'people' ? (
              <>
              <p onClick={() => navigate('/card')}><SlBasket/> ตะกร้า</p>
              <p><IoReceiptOutline/> คำสั่งซื้อ</p>
              </>
            ) : (
              <>
              <p onClick={() => navigate('/order')}><SlBasket/> ออเดอร์</p>
              <p onClick={() => navigate('/setting-shope')}><TbBrandShopee/> ตั้งค่าร้าน</p>
              
              </>
            )}
              
              <p onClick={() => {localStorage.removeItem('_TokenId'); window.location.reload()}}><IoMdPower/> ออกจากระบบ</p>
          </div>
        </div>
      </div>

    <div style={{position: 'sticky', top: 0, zIndex: 1000}}>
    <Nav sendData={sendDataNav}/>
    </div>
      <div className='container'>
        <div className="welcome">
          <div className="content-text">
            <div className="text">
            <h1>welcome to </h1>
            <h1>bangbaimai </h1>
            <h1>store</h1>
          </div>
          <p>เว็ปนี้เป็นหนึ่งในวิชาการศึกษาค้นคว้าด้วยตนเอง (Independent Study: IS) เว็ปนี้ใช้สำหรับดูว่าร้านค้าหรือบริการไหนในบางใบไม้เปิดให้บริการบ้าง และสามารถสั่งอาหารหรือจองบริการในร้านค้านั้นๆได้</p>
          </div>
        </div>
        <div className="content">
          {Data.map((d, index) =>{

            // console.log(d.shope.name)

            return (
              <>
                <div className="box" key={index} onClick={() => navigate(`/detail/${d._id}`)}>
                  {d.shope.map(r => {
                    return(
                      <>
                    <img src={r.image} alt="" />
                    <h1>{r.shope_name}</h1>
                    <div className="data" style={{marginTop: '20px'}}>
                    <div style={{display: 'flex', gap: '10px'}}><h3>สถานะ: </h3>{r.shope_status ? "🟢เปิดให้บริการ" : "⚪ปิดให้บริการ"}</div>
                    <div style={{display: 'flex', gap: '10px', justifyContent: 'center', alignItems: 'center', marginTop: '10px'}} className='text'><h3>เวลาเปิด: </h3>{r.date}</div>
                    <div style={{display: 'flex', gap: '10px', color: 'green'}} className='other'><h3 style={{marginTop: '40px'}}>คลิกเพื่อดูรายละเอียด</h3></div>
                </div>
                    </>
                    )
                  })}
              </div>
            </>
            )
          })}
        </div>
      </div>
    </>
  )
}

export default App
