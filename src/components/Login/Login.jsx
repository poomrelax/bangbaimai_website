import React, { useState, useEffect } from 'react'
import loginstyle from './Login.module.css'

function Login() {

    const [username, setusername] = useState("")
    const [password, setpassword] = useState("")
    const [checkbox, setcheckbox] = useState(false)

  return (
    <>
        <div className={loginstyle.container}>
            <div className={loginstyle.login}>
                <h1>login / เข้าสู่ระบบ</h1>
                <div className={loginstyle.form_login}>
                    <form>
                        <div className={loginstyle.input}>
                            <p>Username / ชื่อผู้ใช้</p>
                            <input type="text" placeholder='Username' onChange={(r) => setusername(r.target.value)} autoFocus/>
                        </div>
                        <div className={loginstyle.input}>
                            <p>Password / รหัสผ่าน</p>
                            <input type={checkbox ? "text" : "password"} placeholder='Password' onChange={(r) => setpassword(r.target.value)} autoFocus/>
                        </div>
                        <div className={loginstyle.checkbox}>
                            <p><input type="checkbox" onChange={() => setcheckbox(!checkbox)}/> แสดงรหัสผ่าน</p>
                        </div>

                        <button>Login / เข้าสู่ระบบ</button>
                        <p style={{marginTop: '4rem', fontFamily: 'var(--font)', fontSize: '14px'}}>ยังไม่มีบัญชีใช้ไหม <a href="/register">สมัครสมาชิก</a></p>
                    </form>
                </div>
            </div>
            <div className={loginstyle.image}><img src="/thumb-65db8b65dc6ec.jpg" /></div>
        </div>
    </>
  )
}

export default Login