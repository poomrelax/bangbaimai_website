import React, { useState, useEffect } from 'react'
import loginstyle from './Login.module.css'
import api_ from '../../../url_data.json'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { ClockLoader } from 'react-spinners'


function Login() {

    const [username, setusername] = useState("")
    const [password, setpassword] = useState("")
    const [checkbox, setcheckbox] = useState(false)
    const [loadding, setloadding] = useState(false)

    const api = api_ .url_api+ "bangbaimai/"
    const navigate = useNavigate()


    const submit = (e) => {
        setloadding(true)
        e.preventDefault()

        const data = {
            username: username,
            password: password
        }

        if(username == "") {
            toast.warning('โปรดใส่ชื่อผู้ใช้ / please enter username')
            setloadding(false)
        }else if(password == "") {
            toast.warning('โปรดใส่รหัสผ่าน / please enter password')
            setloadding(false)
        }else{
            axios.post(api + 'login', data).then(r => {
            const res = r.data

            if(res.message === 'not_a_user'){
                toast.error('ไม่มีบัญชีนี้ในระบบ')
                setusername('')
                setpassword('')
            setloadding(false)
            }else if(res.message === 'password_incorrect'){
                toast.error('รหัสผ่านไม่ถูกต้อง')
                setpassword('')
            setloadding(false)
            }else{
            setloadding(false)
                toast.success('เข้าสู่ระบบ สำเร็จ')
                localStorage.setItem('_TokenId', res.token)
                setTimeout(() => {
                    navigate('/')
                }, 2000)
            }
        })
        }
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
        <div className={loginstyle.container}>
            <div className={loginstyle.login}>
                <h1>login / เข้าสู่ระบบ</h1>
                <div className={loginstyle.form_login}>
                    <form onSubmit={submit}>
                        <div className={loginstyle.input}>
                            <p>Username / ชื่อผู้ใช้</p>
                            <input value={username} type="text" placeholder='Username' onChange={(r) => setusername(r.target.value)} autoFocus/>
                        </div>
                        <div className={loginstyle.input}>
                            <p>Password / รหัสผ่าน</p>
                            <input value={password} type={checkbox ? "text" : "password"} placeholder='Password' onChange={(r) => setpassword(r.target.value)} autoFocus/>
                        </div>
                        <div className={loginstyle.checkbox}>
                            <p><input type="checkbox" onChange={() => setcheckbox(!checkbox)}/> แสดงรหัสผ่าน</p>
                        </div>

                        <button type='submit'>Login / เข้าสู่ระบบ</button>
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