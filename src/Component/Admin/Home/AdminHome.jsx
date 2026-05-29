import React from 'react'
import HeroSection from '../../HeroSection'
import Sidebar from '../../Sidebar'
import { Link } from 'react-router-dom'

export default function AdminHome() {
    return (
        <>
            <HeroSection title="Admin" />
            <div className="container-fluid">
                <div className="row">
                    <div className="col-md-3">
                        <Sidebar />
                    </div>
                    <div className="col-md-9">
                        <div className="row">
                            <div className="col-md-3">
                                <img src="/img/noimage1.jpeg" height={265} width="100%" alt="" />
                            </div>
                            <div className="col-md-9">
                                <h5 className='text-center text-light bg-primary p-2'>Admin Section</h5>
                                <table className='table table-bordered table-striped table-hover'>
                                    <tbody>
                                        <tr>
                                            <th>Name</th>
                                            <td>Manish Kumar</td>
                                        </tr>
                                        <tr>
                                            <th>Username</th>
                                            <td>manish</td>
                                        </tr>
                                        <tr>
                                            <th>Email</th>
                                            <td>kumarthakurmanish@gmail.com</td>
                                        </tr>
                                        <tr>
                                            <th>Phone</th>
                                            <td>7061974765</td>
                                        </tr>
                                        <tr>
                                            <td colSpan={2}><Link to="/update-profile" className='btn btn-primary w-100 btn-color'>Update Profile</Link></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
