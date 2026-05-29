import React, { useEffect, useState } from 'react'
import HeroSection from '../../HeroSection'
import Sidebar from '../../Sidebar'
import { Link, useNavigate, useParams } from 'react-router-dom'
import formValidators from '../../Validator/formValidators'
import imageValidators from '../../Validator/imageValidators'

export default function AdminUpdateMainCategory() {
    let { id } = useParams()
    let [allData, setAllData] = useState([])
    let [data, setData] = useState({
        name: "",
        pic: "",
        active: true
    })

    let [errorMessage, setErrorMessage] = useState({
        name: "",
        pic: ""
    })

    let [show, setShow] = useState(false)
    let navigate = useNavigate()

    function getInputData(e) {
        let name = e.target.name
        let value = e.target.files ? "/maincategory/" + e.target.files[0].name : e.target.value
        if (name !== "active") {
            setErrorMessage((old) => {
                return {
                    ...old,
                    [name]: e.target.files ? imageValidators(e) : formValidators(e)
                }
            })
            setData((old) => {
                return {
                    ...old,
                    [name]: name === "active" ? (value === "1" ? true : false) : value
                }
            })
        }
    }
    async function postData(e) {
        e.preventDefault()
        let error = Object.values(errorMessage).find((x) => x !== "")
        if (error)
            setShow(true)

        else {
            let item = allData.find((x) => x.name.toLocaleLowerCase() === data.name.toLocaleLowerCase() && x.id !== id)
            if (item) {
                setShow(true)
                setErrorMessage((old) => {
                    return {
                        ...old,
                        "name": "Maincatergory us Already exists"
                    }
                })
            }
            else {
                let response = await fetch(`${process.env.REACT_APP_SERVER}/maincategory/${id}`, {
                    method: "PUT",
                    headers: {
                        "content-type": "application/json"
                    },
                    body: JSON.stringify({ ...data })
                })
                response = await response.json()
                if (response)
                    navigate("/admin/maincategory")
                else
                    alert("Something Went Wrong")
            }
        }
    }
    useEffect(() => {
        (async () => {
            let response = await fetch(`${process.env.REACT_APP_SERVER}/maincategory`, {
                method: "GET",
                headers: {
                    "content-type": "application/json"
                },
            })
            response = await response.json()
            setAllData(response)
            setData(response.find((x) => x.id === id))
        })()
    }, [])

    return (
        <>
            <HeroSection title="Admin" />
            <div className="container-fluid">
                <div className="row">
                    <div className="col-md-3">
                        <Sidebar />
                    </div>
                    <div className="col-md-9">
                        <h5 className='text-light text-center bg-primary p-2'> Update MainCategory <Link to="/admin/maincategory" className='fa fa-backward text-light float-end'></Link></h5>
                        <form onSubmit={postData}>
                            <div className="mb-3">
                                <label>Name*</label>
                                <input type="text" name="name" value={data.name} onChange={getInputData} placeholder='MainCategory Name' className={`form-control border-3 ${show && errorMessage.name ? "border-danger" : "border-primary"}`} />
                                {show && errorMessage.name ? <p className='text-danger text-capitalize'>{errorMessage.name}</p> : null}
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label>Pic*</label>
                                    <input type="file" name="pic" onChange={getInputData} placeholder='MainCategory Pic' className={`form-control border-3 ${show && errorMessage.pic ? "border-danger" : "border-primary"}`} />
                                    {show && errorMessage.pic ? <p className='text-danger text-capitalize'>{errorMessage.pic}</p> : null}
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label>Active*</label>
                                    <select name="active" value={data.active ? "1" : "0"} className='form-select border-3 border-primary' onChange={getInputData}>
                                        <option value="1">Yes</option>
                                        <option value="0">No</option>
                                    </select>
                                </div>
                            </div>
                            <div className="mb-3">
                                <button type="submit" className='btn btn-primary w-100 btn-color'>Update</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
