import React, { useEffect, useState } from 'react'
import $ from 'jquery'
import 'datatables.net-dt/css/dataTables.dataTables.min.css'
import 'datatables.net'
import HeroSection from '../../HeroSection'
import Sidebar from '../../Sidebar'
import { Link } from 'react-router-dom'

export default function AdminMainCategory() {
    let [data, setData] = useState([])

    async function deleteRecord(id) {
        if (window.confirm("Are you sure want to delete")) {
            let response = await fetch(`${process.env.REACT_APP_SERVER}/maincategory/${id}`, {
                method: "DELETE",
                headers: {
                    "content-type": "application/json"
                }
            })
            response = await response.json()
            getAPIData()
        }
    }

    async function getAPIData() {
        let response = await fetch(`${process.env.REACT_APP_SERVER}/maincategory`, {
            method: "GET",
            headers: {
                "content-type": "application/json"
            }
        })
        response = await response.json()
        if (response)
            setData(response)
        else
            alert("Something Went Wrong")

        let time = setTimeout(() => {
            $("#DataTable").DataTable()
        }, 500);
        return time
    }
    useEffect(() => {
        let time = getAPIData()
        return () => clearTimeout(time)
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
                        <h5 className='text-center text-light bg-primary p-2'>MainCategory <Link to="/admin/maincategory/create"><i className='fa fa-plus text-light float-end'></i></Link></h5>
                        <table className='table table-bordered table-hover table-striped' id='DataTable'>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Pic</th>
                                    <th>Active</th>
                                    <th></th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    data.map((item, index) => {
                                        return <tr key={index}>
                                            <td>{item.id}</td>
                                            <td>{item.name}</td>
                                            <td><Link to={`${process.env.REACT_APP_SERVER}${item.pic}`} target='_blank' rel='noreferror'>
                                                <img src={`${process.env.REACT_APP_SERVER}${item.pic}`} height={50} width={80} alt="Maincategory" className='rounded' />
                                            </Link>
                                            </td>
                                            <td>{item.active ? "Yes" : "No"}</td>
                                            <td><Link to={`/admin/maincategory/update/${item.id}`} className='btn btn-primary'><i className='fa fa-edit'></i></Link></td>
                                            <td><button className='btn btn-danger' onClick={() => deleteRecord(item.id)}><i className='fa fa-trash'></i></button></td>
                                        </tr>
                                    })
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    )
}
