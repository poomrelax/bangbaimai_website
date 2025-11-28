import React, { useState, useEffect } from 'react'
import registerstyle from './Regster.module.css'
import Select from 'react-select/base'

function Register() {

    const [username, setusername] = useState("")
    const [password, setpassword] = useState("")
    const [Cpassword, setCpassword] = useState("")
    const [status, setstatus] = useState("")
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