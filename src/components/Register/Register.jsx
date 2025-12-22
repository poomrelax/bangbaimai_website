import React, { useState, useEffect } from 'react'
import registerstyle from './Regster.module.css'
import Select from 'react-select/base'
import api_ from '../../../url_data.json'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { ClockLoader } from 'react-spinners'

function Register() {

    const [username, setusername] = useState("")
    const [password, setpassword] = useState("")
    const [Cpassword, setCpassword] = useState("")
    const [status, setstatus] = useState("")
    const [ShopeName, setShopeName] = useState("")
    const [FullName, setFullName] = useState("")
    const [StatusShope, setStatusShope] = useState(false)
    const [Image, setImage] = useState(null)
    const [Phone, setPhone] = useState("")
    const [Date, setDate] = useState("")
    const [checkbox, setcheckbox] = useState("")
    const [loadding, setloadding] = useState(false)

    const api = api_ .url_api+ "bangbaimai/"
    const navigate = useNavigate()

    const selectStatus = [
        {value: 'people', label: 'people / บุคคลทั่วไป'},
        {value: 'seller', label: 'seller / คนขายสินค้า'},
    ]

    const submit = async (e) => {
        e.preventDefault()
        const Sshop = () => {
            if(StatusShope == 'on') {
                return true
            }else{
                return false
            }
        }

        // console.log(ShopeName, FullName, Image, Phone, Date, checkbox)

        if(username == "") {
            toast.warning('โปรดใส่ชื่อผู้ใช้ / please enter username')
        }else if(password == "") {
            toast.warning('โปรดใส่รหัสผ่าน / please enter password')
        }else if(Cpassword == "") {
            toast.warning('โปรดยืนยันรหัสผ่าน / please confirm password')
        }else if(Cpassword != password) {
            toast.error('รหัสผ่านไม่ตรงกัน / This password not match')
            setCpassword('')
        }else if(status == "") {
            toast.warning('โปรดเลือกสถานะบัญชี / please select status user')
        }else if(status == 'seller' && ShopeName == ""){
            toast.warning('โปรดใส่ชื่อร้าน / please enter ShopeName')
        }else if(status == 'seller' && FullName == ""){
            toast.warning('โปรดใส่ชื่อ-นามสกุล / please enter fullName')
        }else if(status == 'seller' && Image == null){
            toast.warning('โปรดใส่รูปร้าน/ please enter Shop Image')
        }else if(status == 'seller' && Phone == ""){
            toast.warning('โปรดใส่เบอร์โทร / please enter Phone Number')
        }else if(status == 'seller' && Date == ""){
            toast.warning('โปรดใส่เวลาเปิดปิดร้าน / please enter Time')
        }else{
            setloadding(true)
            const data = new FormData()
            data.append("username", username)
            data.append("password", password)
            data.append("status", status)
            data.append("shopname", ShopeName)
            data.append("fullname", FullName)
            data.append("statusshop", StatusShope)
            data.append("image", Image)
            data.append("phone", Phone)
            data.append("date", Date)

            await axios.post(api + "register", data, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            }).then(r => {
                setloadding(false)
                localStorage.setItem('_TokenId', r.data.id)
                toast.success('สมัครสำเร็จ / register successfully')
                setTimeout(() => {
                    if(r == 'seller') {
                        navigate('/setting-shope')
                    }else{
                        navigate('/')
                    }
                }, 2000)
            })
            }



    }

    const nubmerFormat = (e) => {
        const value = e.target.value.replace(/\D/g, "")

        let phone = ''

        if(value.length > 3 && value.length <= 6){
            phone = value.slice(0,3) + '-' + value.slice(3)
        }else if(value.length > 6) {
            phone = value.slice(0,3) + '-' + value.slice(3, 6) + "-" + value.slice(6, 10)
        }else{
            phone = value
        }

        setPhone(phone)
    }

    const DateFormat = (e) => {
        const value = e.target.value.replace(/\D/g, "")

        let date = ''

        if(value.length > 2 && value.length <= 4) {
            date = value.slice(0, 2) + ":" + value.slice(2)
        }else if(value.length > 4 && value.length <= 6) {
            date = value.slice(0,2) + ":" + value.slice(2,4) + ' - ' + value.slice(4)
        }else if(value.length > 6) {
            date = value.slice(0,2) + ":" + value.slice(2,4) + ' - ' + value.slice(4,6) + ':' + value.slice(6,8)
        }else {
            date = value
        }

        setDate(date)
    }

  return (
    <>
            {loadding && (
        <div className="loadding">
            <ClockLoader color="#fff"/>
            <h1>loadding...</h1>
        </div>
        )}
        <ToastContainer/>
        <div className={registerstyle.container}>
            <div className={registerstyle.image}><img src="/thumb-65db8b65dc6ec.jpg" /></div>
            <div className={registerstyle.register}>
                <h1>register / สมัครสมาชิก</h1>
                <form onSubmit={submit}>
                    <div className={registerstyle.input}>
                        <p>Username / ชื่อผู้ใช้</p>
                        <input type="text" value={username} placeholder='Username' onChange={(r) => setusername(r.target.value)} autoFocus/>
                    </div>
                    <div className={registerstyle.input}>
                        <p>Password / รหัสผ่าน</p>
                        <input type={checkbox ? "text" : "password"} value={password} placeholder='Password' onChange={(r) => setpassword(r.target.value)} />
                    </div>
                    <div className={registerstyle.input}>
                        <p>ConfirmPassword / ยืนยันรหัสผ่าน</p>
                        <input value={Cpassword} type={checkbox ? "text" : "password"} placeholder='Password' onChange={(r) => setCpassword(r.target.value)} />
                    </div>
                    <div className={registerstyle.checkbox}>
                        <p><input value={checkbox} type="checkbox" onChange={() => setcheckbox(!checkbox)}/> แสดงรหัสผ่าน</p>
                    </div>
                    <div className={registerstyle.input} style={{marginTop: '3rem'}}>
                        <p>Choose status / เลือกสถานะบัญชี</p>
                        <select value={status} onChange={(e) => setstatus(e.target.value)}>
                            <option value="" style={{color: '#ff893aff'}}>Choose status / เลือกสถานะบัญชี</option>
                            {selectStatus.map(r => {
                                return (
                                    <option value={r.value} key={r.value}>{r.label}</option>
                                )
                            })}
                        </select>
                    </div>
                        {status == "seller" && (
                        <div className={registerstyle.shope}>
                            <h2>setting / ตั้งค่า</h2>
                            <div className={registerstyle.content}>
                            <div className={registerstyle.input}>
                                <div style={{display: 'flex'}}><p>Shop name / ชื่อร้านค้า</p> <p style={{color: 'red', marginLeft: '5px'}}>*</p></div>
                                <input value={ShopeName} type="text" placeholder='Shop name' onChange={(r) => setShopeName(r.target.value)} />
                            </div>
                            <div className={registerstyle.input}>
                                <div style={{display: 'flex'}}><p>Full Name / ชื่อ-นามสกุล</p> <p style={{color: 'red', marginLeft: '5px'}}>*</p></div>
                                <input value={FullName} type="text" placeholder='Full Name' onChange={(r) => setFullName(r.target.value)} />
                            </div>
                            <div className={registerstyle.input}>
                                <div style={{display: 'flex'}}><p>Image Shope / รูปร้านค้า</p> <p style={{color: 'red', marginLeft: '5px'}}>*</p></div>
                                <input  type="file" placeholder='Image Shope' onChange={(r) => setImage(r.target.files[0])} />
                            </div>
                            <div className={registerstyle.input}>
                                <div style={{display: 'flex'}}><p>Phone Number / เบอร์โทร</p> <p style={{color: 'red', marginLeft: '5px'}}>*</p></div>
                                <input type="text" placeholder='Phone Number'  value={Phone} onInput={nubmerFormat}/>
                            </div>
                            <div className={registerstyle.input}>
                                <div style={{display: 'flex'}}><p>Date shope / เวลาเปิดขาย (เช่น "08:00 - 17:00")</p> <p style={{color: 'red', marginLeft: '5px'}}>*</p></div>
                                <input type="text" placeholder='ใส่ตัวเลขได้เลย' value={Date} onInput={DateFormat}/>
                            </div>
                            <div style={{border: 'none', fontFamily: '"Playpen Sans Thai", cursive', fontSize: '13px',}}>
                                <p style={{marginBottom: '1rem'}}>status / สถานะร้าน</p>
                                <p>เปิด/ปิด</p>
                                <input type="checkbox" value={StatusShope} onChange={(r) => setStatusShope(r.target.checked)} style={{padding: '4rem', width: '20px'}}/>

                            </div>
                            </div>
                        </div>
                        )}
                    <button>register / สมัครสมาชิก</button>
                </form>
            </div>
        </div>
    </>
  )
}

export default Register