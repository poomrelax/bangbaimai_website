import React, { useState, useEffect, useRef } from 'react'
import styleEdit from './Edit.module.css'
import { useNavigate, useParams } from 'react-router-dom'
import api_ from '../../../../url_data.json'
import { FaArrowLeft } from "react-icons/fa";
import { MdOutlineEdit } from "react-icons/md";
import { toast, ToastContainer } from 'react-toastify';
import { ClockLoader } from 'react-spinners'
import axios from 'axios'

function Edit() {

    const [Data, setData] = useState({})
    const [MenuName, setMenuName] = useState("")
    const [Price, setPrice] = useState("")
    const [Image, setImage] = useState(null)
    const [NewImage, setNewImage] = useState(null)
    const [loadding, setloadding] =useState(true)

    const { id } = useParams()
    const api = api_.url_api + "bangbaimai/"
    const navigate = useNavigate()
    const fileRef = useRef(null)

    const data = {
        id: id
    }

    const getData = async () => {

        await axios.post(api + 'edit', data).then(r => {
            setMenuName(r.data.menu)
            setPrice(r.data.price)
            setImage(r.data.menu_image)
            // console.log(r.data)
            setloadding(false)
        })
    }

    const updateImage = (e) => {
        const file = e.target.files[0]
        setNewImage(file)

        if (file) {
            const url = URL.createObjectURL(file)
            setImage(url)
        }
    }

    const Update = async (e) => {

        e.preventDefault()
        setloadding(true)

        if(MenuName == ""){
        toast.warning('โปรดใส่ชื่อเมณู / please enter menu name')
        setloadding(false)
        }else if(Price == "") {
        toast.warning('โปรดใส่ราคา / please enter menu price')
        setloadding(false)
        }else if(Image == null) {
        toast.warning('โปรดใส่รูปภาพเมณู / please enter menu image')
        setloadding(false)
        }else{
         const checkImageChang = () => {
            if (NewImage != null){
                return NewImage
            }else{
                return Image
            }
        }

        const data = new FormData()
        data.append("id", id)
        data.append("Menu", MenuName)
        data.append("Image", checkImageChang())
        data.append("Price", Price)

        await axios.put(api + 'edit', data).then(r => {
            setloadding(false)
            toast.success('แก้ไขเมณูสำเร็จ / edit menu success')
            setTimeout(() => {
            navigate('/setting-shope')
            }, 1500)
        })
        }

    }

    const DeleteMenu = async () => {

        const data = {
            id: id,
            token: localStorage.getItem('_TokenId')
        }

        await axios.post(api + 'delete_menu', data).then(r => {
            console.log(r.data)
            // navigate('/setting-shope')
        })
    }

    useEffect(() => {
        getData()
        console.log(Data)
    }, [])

  return (
    <>
        {loadding && (
      <div style={{position: 'fixed', width: '100%', height: '100%', top: 0, zIndex: 9999, background: 'rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: '#fff', fontFamily: '"Playpen Sans Thai", cursive'}}>
        <ClockLoader color="#fff"/>
        <h1 style={{marginTop: '1rem'}}>loadding...</h1>
      </div>
    )}

    <ToastContainer/>
    <div className={styleEdit.content}>
      <div className={styleEdit.menu_container}>
          <FaArrowLeft size={20} onClick={() => navigate('/setting-shope')} style={{cursor: 'pointer'}}/>
          <h2 className={styleEdit.menu_header}>แก้ไขเมณู / EDIT MENU</h2>

          <div className={styleEdit.image_edit}>
            <div className={styleEdit.changImage}>
                <img src={Image} onClick={() => fileRef.current.click()}/>
                <MdOutlineEdit className={styleEdit.edit} color='#fff' size={30}/>
            </div>
            <input type="file" style={{display: 'none'}} ref={fileRef} onChange={updateImage}/>
          </div>
        
          <div className={styleEdit.menu_form}>
            
              <label >ชื่อเมนู / menu name</label>
              <input type="text" value={MenuName} placeholder='ชื่อเมนู / menu name'  required onChange={(r) => setMenuName(r.target.value)}/>
              <label >ราคา / price</label>
              <input type="number" value={Price} placeholder='ราคา / price' min="0" step="0.01" required onChange={(r) => setPrice(r.target.value)}/>


              <button onClick={Update} className={styleEdit.add_button}>ยืนยันการแก้ไข / Confirm Update</button>
              <button  className={styleEdit.delete_button} onClick={DeleteMenu}>ลบเมณู / Delete Menu</button>
          </div>
      </div>
    </div>
    </>
  )
}

export default Edit