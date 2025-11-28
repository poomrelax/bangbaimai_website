import React, { useState, useEffect } from 'react'
import registerstyle from './Regster.module.css'
import Select from 'react-select/base'

function Register() {

    const [username, setusername] = useState("")
    const [password, setpassword] = useState("")
    const [Cpassword, setCpassword] = useState("")
    const [status, setstatus] = useState("")
    const [ShopeName, setShopeName] = useState("")
    const [FullName, setFullName] = useState("")
    const [StatusShope, setStatusShope] = useState("")
    const [Image, setImage] = useState("")
    const [Phone, setPhone] = useState("")
    const [Date, setDate] = useState("")
    const [checkbox, setcheckbox] = useState(false)

    const selectStatus = [
        {value: 'people', label: 'people / บุคคลทั่วไป'},
        {value: 'seller', label: 'seller / คนขายสินค้า'},
    ]

  return (
    <>
        <div className={registerstyle.container}>
            <div className={registerstyle.image}><img src="/thumb-65db8b65dc6ec.jpg" /></div>
            <div className={registerstyle.register}>
                <h1>register / สมัครสมาชิก</h1>
                <form>
                    <div className={registerstyle.input}>
                        <p>Username / ชื่อผู้ใช้</p>
                        <input type="text" placeholder='Username' onChange={(r) => setusername(r.target.value)} autoFocus/>
                    </div>
                    <div className={registerstyle.input}>
                        <p>Password / รหัสผ่าน</p>
                        <input type={checkbox ? "text" : "password"} placeholder='Password' onChange={(r) => setpassword(r.target.value)} />
                    </div>
                    <div className={registerstyle.input}>
                        <p>ConfirmPassword / ยืนยันรหัสผ่าน</p>
                        <input type={checkbox ? "text" : "password"} placeholder='Password' onChange={(r) => setCpassword(r.target.value)} />
                    </div>
                    <div className={registerstyle.checkbox}>
                        <p><input type="checkbox" onChange={() => setcheckbox(!checkbox)}/> แสดงรหัสผ่าน</p>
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
                                <p>Shop name / ชื่อร้านค้า</p>
                                <input type="text" placeholder='Shop name' onChange={(r) => setShopeName(r.target.value)} />
                            </div>
                            <div className={registerstyle.input}>
                                <p>Full Name / ชื่อ-นามสกุล</p>
                                <input type="text" placeholder='Full Name' onChange={(r) => setFullName(r.target.value)} />
                            </div>
                            <div className={registerstyle.input}>
                                <p>Image Shope / รูปร้านค้า</p>
                                <input type="file" placeholder='Image Shope' onChange={(r) => setImage(r.target.value)} />
                            </div>
                            <div className={registerstyle.input}>
                                <p>Phone Number / ชื่อร้านค้า</p>
                                <input type="number" placeholder='Phone Number' onChange={(r) => setPhone(r.target.value)} />
                            </div>
                            <div className={registerstyle.input}>
                                <p>Date shope / เวลาเปิดขาย (เช่น "08:00 - 17:00")</p>
                                <input type="text" placeholder='เช่น "08:00 - 17:00"' onChange={(r) => setDate(r.target.value)} />
                            </div>
                            <div style={{border: 'none', fontFamily: '"Playpen Sans Thai", cursive', fontSize: '13px',}}>
                                <p style={{marginBottom: '1rem'}}>status / สถานะร้าน</p>
                                <input type="checkbox" onChange={(r) => setStatusShope(r.target.value)} style={{padding: '3rem'}}/>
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