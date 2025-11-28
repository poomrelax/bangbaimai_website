import React, { useState, useEffect } from 'react'
import detailstyle from './Detail.module.css'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import api_ from '../../../../url_data.json'
import { FaArrowLeft } from "react-icons/fa";
import Basket from '../../Basket/Basket'

function Detail() {

    const [Data, setData] = useState([])
    const [MenuData, setMenuData] = useState([])
    const [status, setstatus] = useState(true)
    const [date, setdate] = useState("")

    const { id } = useParams()
    const api = api_.url_api + "bangbaimai/"
    const navigate = useNavigate()


    const getdata = async () => {
        const data = {
            id: id
        }

        await axios.post(api + "detail", data).then(r => {
            setData(r.data.shope)
            setdate(r.data.shope[0].date)
            setMenuData(r.data.menu)
        })
    }

    const Rewind = () => {
        if(window.history.length > 1) {
            navigate(-1)
        }else{
            navigate("/")
        }
    }



useEffect(() => {
     getdata()
}, [])


  return (
    <>
        <div className={detailstyle.container}>
            <div className={detailstyle.detail}>
                <button onClick={Rewind}><FaArrowLeft size={20}/></button>
                {Data.map((d, index) => {
                    return (
                        <>
                            <img src={d.image}/>
                            <p>ร้าน : {d.shope_name}</p>
                            <div className={detailstyle.name}>
                                <img src="https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png"/>
                                <p>{d.name}</p>
                            </div>
                            <div className={detailstyle.phone}>
                                <img src="https://cdn-icons-png.freepik.com/256/4436/4436746.png?semt=ais_white_label"/>
                                <p>{d.phone}</p>
                            </div>
                            {status ? (
                                <>
                                <div className={detailstyle.date}>
                                    <img src="https://icons.veryicon.com/png/o/miscellaneous/esgcc-basic-icon-library/date-71.png"/>
                                    <p style={{color: 'rgba(16, 138, 0, 1)'}}>{d.date}</p>
                                </div>
                                </>
                            ) : (
                                <>
                                <div className={detailstyle.date}>
                                    <img src="https://icons.veryicon.com/png/o/miscellaneous/esgcc-basic-icon-library/date-71.png"/>
                                    <p style={{color: 'rgba(231, 0, 0, 1)'}}>{d.date}</p>
                                </div>
                                </>
                            )}
                        </>
                    )
                })}
            </div>
            <div className={detailstyle.shope}>
                <div style={{position: 'sticky', top: 0, zIndex: 1056, width:'100%'}}><Basket/></div>
                <div className={detailstyle.content}>
                    {MenuData.map((d, index) => {
                      return (
                        <div className={detailstyle.box}>
                            <img src={d.menu_image}/>
                            <p>{d.menu}</p>
                            <h3>{d.price} ฿</h3>
                            <button>Add to cart</button>
                        </div>
                      )
                    })}
                </div>
            </div>
        </div>
    </>
  )
}

export default Detail