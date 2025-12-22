import React, { useState, useEffect } from 'react'
import styleSetting from './Setting_Shope.module.css'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import api_ from '../../../url_data.json'
import { FaArrowLeft } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";
import { MdOutlineEdit } from "react-icons/md";
import { ClockLoader } from 'react-spinners'
import { toast, ToastContainer } from 'react-toastify'
import Basket from '../Basket/Basket'

function Setting_Shope() {

        const [Data, setData] = useState([])
        const [MenuData, setMenuData] = useState([])
        const [status, setstatus] = useState(true)
        const [date, setdate] = useState("")
        const [deletestatus, setdeletestatus] = useState(true)
        const [selectMenu, setselectMenu] = useState([])
        const [loadding, setloadding] =useState(true)

    
        const { id } = useParams()
        const api = api_.url_api + "bangbaimai/"
        const navigate = useNavigate()
        const Token = localStorage.getItem('_TokenId')

        const statusDelete = () => {
            if(selectMenu.length !== 0) {
                setdeletestatus(true)
            }else{
                setdeletestatus(false)
            }
        }

        const checkUser = async () => {
            const data = {
                token: Token
            }

            await axios.post(api + "checkuser", data).then(r => {
                if(r.data.statusUser == 'seller') {
                    return
                }else{
                    alert('คุณไม่ใช้ผู้ค่าขาย')
                    navigate('/')
                }
            })

        }
    
    
        const getdata = async () => {
            const data = {
                id: Token
            }
    
            await axios.post(api + "detail", data).then(r => {
                setData(r.data.shope)
                setdate(r.data.shope[0].date)
                setMenuData(r.data.menu)
                setloadding(false)
            })
        }
    
        const Rewind = () => {
            navigate('/')
        }

        const selectAll = () => {
            if(selectMenu.length === MenuData.length) {
                setselectMenu([])
            }else{
                setselectMenu(MenuData.map(r => r.id))
            }

        }

        const selectmenu = (id) => {
            setselectMenu((p) => {
               return p.includes(id) ? p.filter(r => r !== id) : [...p, id]
            })

            
        }

        const DeleteMenu = async () => {
            setloadding(true)
            for(const r of selectMenu){

                const data = {
                    id: r,
                    token: localStorage.getItem('_TokenId')
                }

                await axios.post(api + 'delete_menu', data)

                // console.log(r)
            }

            getdata()
        }

    
    
    useEffect(() => {
         getdata()
         checkUser()
    }, [])

    useEffect(() => {
        setdeletestatus(selectMenu.length === 0);
    }, [selectMenu]);

  return (
    <>
        {loadding && (
      <div style={{position: 'fixed', width: '100%', height: '100%', top: 0, zIndex: 9999, background: 'rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: '#fff', fontFamily: '"Playpen Sans Thai", cursive'}}>
        <ClockLoader color="#fff"/>
        <h1 style={{marginTop: '1rem'}}>กำลังโหลด / Loadding</h1>
      </div>
    )}

        <ToastContainer/>
        <div className={styleSetting.container}>
                    <div className={styleSetting.detail}>
                        <button onClick={Rewind}><FaArrowLeft size={20}/></button>
                        {Data.map((d, index) => {
                            return (
                                <>
                                    <img src={d.image}/>
                                    <p>ร้าน : {d.shope_name}</p>
                                    <div className={styleSetting.name}>
                                        <img src="https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png"/>
                                        <p>{d.name}</p>
                                    </div>
                                    <div className={styleSetting.phone}>
                                        <img src="https://cdn-icons-png.freepik.com/256/4436/4436746.png?semt=ais_white_label"/>
                                        <p>{d.phone}</p>
                                    </div>
                                    {status ? (
                                        <>
                                        <div className={styleSetting.date}>
                                            <img src="https://icons.veryicon.com/png/o/miscellaneous/esgcc-basic-icon-library/date-71.png"/>
                                            <p style={{color: 'rgba(16, 138, 0, 1)'}}>{d.date}</p>
                                        </div>
                                        </>
                                    ) : (
                                        <>
                                        <div className={styleSetting.date}>
                                            <img src="https://icons.veryicon.com/png/o/miscellaneous/esgcc-basic-icon-library/date-71.png"/>
                                            <p style={{color: 'rgba(231, 0, 0, 1)'}}>{d.date}</p>
                                        </div>
                                        </>
                                    )}
                                </>
                            )
                        })}
                    </div>
                    <div className={styleSetting.shope}>
                        <div className={styleSetting.tootle}>
                            <input title='เลือกทั้งหมด' onChange={() => (selectAll())} type="checkbox" checked={MenuData.length > 0 && selectMenu.length === MenuData.length} />
                            <button title='เพิ่มเมณู' className={styleSetting.add} onClick={() => navigate('/setting-shope/add')}>+</button>
                            <button title='ลบเมณู' className={deletestatus ? styleSetting.undelete : styleSetting.delete} onClick={DeleteMenu}><RiDeleteBin6Line size={20}/></button>
                        </div>
                        <div className={styleSetting.content}>
                            {MenuData.map((d, index) => {
                            return (
                                <div className={styleSetting.box} title='คลิกเพื่อแก้ไข' key={d.id} >
                                    <input onChange={() => (selectmenu(d.id))} type="checkbox" title='เลือก' checked={selectMenu.includes(d.id)} style={{cursor: 'pointer'}}/>
                                    <div className={styleSetting.data} onClick={() => navigate('/setting-shope/edit/' + d.id)}>
                                        <MdOutlineEdit size={20} className={styleSetting.edit}/>
                                        <img src={d.menu_image}/>
                                        <p>{d.menu}</p>
                                        <h3>{d.price} ฿</h3>
                                    </div>
                                </div>
                            )
                            })}
                        </div>
                    </div>
                </div>
    </>
  )
}

export default Setting_Shope