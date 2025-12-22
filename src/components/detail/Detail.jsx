import React, { useState, useEffect } from 'react'
import detailstyle from './Detail.module.css'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import api_ from '../../../url_data.json'
import { FaArrowLeft } from "react-icons/fa";
import Basket from '../Basket/Basket'
import { ClockLoader } from 'react-spinners'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';
import { v4 as uuidv4 } from 'uuid'

function Detail() {
    const [Data, setData] = useState([])
    const [MenuData, setMenuData] = useState([])
    const [status, setstatus] = useState(true)
    const [Loadding, setLoadding] = useState(true)
    const [cardItems, setCardItems] = useState([])

    const { id } = useParams()
    const api = api_.url_api + "bangbaimai/"
    const navigate = useNavigate()

    const getdata = async () => {
        const data = { id: id }

        await axios.post(api + "detail", data).then(r => {
            setData(r.data.shope)
            setMenuData(r.data.menu)
            setLoadding(false)
        })
    }

    const Rewind = () => {
        if(window.history.length > 1) {
            navigate(-1)
        } else {
            navigate("/")
        }
    }

    const addtocard = (e) => {
        if(!localStorage.getItem('_TokenId') || localStorage.getItem('_TokenId') == ''){
            navigate('/login')
        }else{
            const data = JSON.parse(localStorage.getItem('card') || '[]')
            const newcard = {id: e.id, index: uuidv4(), image: e.menu_image, menu: e.menu, price: e.price}

            const updatedCard = [...cardItems, newcard]
            setCardItems(updatedCard)
            localStorage.setItem('card', JSON.stringify(updatedCard))

            toast.success('เพิ่มอาหารในตะกร้าแล้ว')
        }
    }

    useEffect(() => {
        const storedCard = JSON.parse(localStorage.getItem('card')) || []
        setCardItems(storedCard)
        getdata()
    }, [])

    return (
        <>
            {Loadding && (
                <div className="loadding">
                    <ClockLoader color="#fff"/>
                    <h1>loading...</h1>
                </div>
            )}
            <ToastContainer/>
            <div className={detailstyle.container}>
                <div className={detailstyle.detail}>
                    <button onClick={Rewind}><FaArrowLeft size={20}/></button>
                    {Data.map((d, index) => (
                        <React.Fragment key={index}>
                            <img src={d.image} alt={d.shope_name}/>
                            <p>ร้าน : {d.shope_name}</p>
                            <div className={detailstyle.name}>
                                <img src="https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png"/>
                                <p>{d.name}</p>
                            </div>
                            <div className={detailstyle.phone}>
                                <img src="https://cdn-icons-png.freepik.com/256/4436/4436746.png?semt=ais_white_label"/>
                                <p>{d.phone}</p>
                            </div>
                            <div className={detailstyle.date}>
                                <img src="https://icons.veryicon.com/png/o/miscellaneous/esgcc-basic-icon-library/date-71.png"/>
                                <p style={{color: status ? 'rgba(16, 138, 0, 1)' : 'rgba(231, 0, 0, 1)'}}>{d.date}</p>
                            </div>
                        </React.Fragment>
                    ))}
                </div>
                <div className={detailstyle.shope}>
                    <div style={{position: 'sticky', top: 0, zIndex: 1056, width:'100%'}}>
                        <Basket data={cardItems}/>
                    </div>
                    <div className={detailstyle.content}>
                        {MenuData.map((d, index) => (
                            <div key={index} className={detailstyle.box}>
                                <img src={d.menu_image} alt={d.menu}/>
                                <p>{d.menu}</p>
                                <h3>{d.price} ฿</h3>
                                <button onClick={() => addtocard(d)}>Add to cart</button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}

export default Detail
