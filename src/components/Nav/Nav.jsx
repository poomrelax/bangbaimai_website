import React, { useState, useEffect } from 'react'
import navstyle from "./Nav.module.css"
import { useNavigate } from 'react-router-dom'

function Nav({ sendData }) {

    const navigate = useNavigate();
    const [hambergerS, sethambergerS] = useState(false)
    const [statusLP, setStatusLP] = useState(false)

    const token = localStorage.getItem('_TokenId')

    useEffect(() => {
        if(token) {
            setStatusLP(true)
        }else{
            setStatusLP(false)
        }
    }, [])

  return (
    <>
        <div className={navstyle.nav}>
            {/* <h1>bangbaimai store</h1> */}
            <img src="/bangbaimai_store.png" onClick={() => navigate("/")}/>
            <div className={navstyle.content}>
                <form action="" onSubmit={(e) => {
                    e.preventDefault()
                }}>
                    {/* <input type="text" placeholder='ค้นหาอาหาร/ร้านค้า' /> */}
                </form>
                <p onClick={() => sendData("all")}>ร้านค้าทั้งหมด</p>
                <p onClick={() => sendData("open")}>ร้านค้าที่เปิดให้บริการ</p>
                {statusLP ? (
                    <>
                        <div className={navstyle.profile}>
                            <img src="/user.png" onClick={() => sendData("open-setting")}/>
                        </div>
                    </>
                ) : (
                    <>
                        <button onClick={() => {navigate("/login")}}>Login</button>
                    </>
                )}
            </div>
            <div className={hambergerS ? navstyle.change : navstyle.hamberger} onClick={() => sethambergerS(!hambergerS)}>
                <div className={navstyle.bar1}></div>
                <div className={navstyle.bar2}></div>
                <div className={navstyle.bar3}></div>
            </div>
        </div>
        <div className={`${navstyle.menu} ${hambergerS ? navstyle.active : ""}`}>
            <div className={navstyle.content}>
                <form action="" onSubmit={(e) => {
                    e.preventDefault()
                }}>
                    <input type="text" placeholder='ค้นหาอาหาร/ร้านค้า' />
                </form>
                <p onClick={() => sendData("all")}>ร้านค้าทั้งหมด</p>
                <p onClick={() => sendData("open")}>ร้านค้าที่เปิดให้บริการ</p>
                {statusLP ? (
                    <>
                        <div className={navstyle.profile}>\
                            <img src="/user.png" onClick={() => sendData("open-setting")}/>
                        </div>
                    </>
                ) : (
                    <>
                        <button onClick={() => {navigate("/login")}}>Login</button>
                    </>
                )}
            </div>
        </div>
    </>
  )
}

export default Nav