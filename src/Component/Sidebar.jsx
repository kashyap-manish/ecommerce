import React from 'react'
import { Link } from 'react-router-dom'

export default function Sidebar() {
    return (
        <>
            <div className="list-group">
                <Link to="/" className="list-group-item list-group-item-action active" aria-current="true"><i className='fa fa-home fe-3'></i><span className='float-end'>Home</span></Link>
                <Link to="/admin/maincategory" className="list-group-item list-group-item-action" aria-current="true"><i className='fa fa-list fe-3'></i><span className='float-end'>MainCategory</span></Link>
                <Link to="/admin/subcategory" className="list-group-item list-group-item-action" aria-current="true"><i className='fa fa-list fe-3'></i><span className='float-end'>SubCategory</span></Link>
                <Link to="/admin/brand" className="list-group-item list-group-item-action" aria-current="true"><i className='fa fa-list fe-3'></i><span className='float-end'>Brand</span></Link>
                <Link to="/admin/product" className="list-group-item list-group-item-action" aria-current="true"><i className='fa fa-list fe-3'></i><span className='float-end'>Product</span></Link>
                <Link to="/admin/testimonials" className="list-group-item list-group-item-action" aria-current="true"><i className='fa fa-star fe-3'></i><span className='float-end'>Testimonials</span></Link>
                <Link to="/admin/trendytreverse" className="list-group-item list-group-item-action" aria-current="true"><i className='fa fa-envelope fe-3'></i><span className='float-end'>TrendyTreverse</span></Link>
                <Link to="/admin/user" className="list-group-item list-group-item-action" aria-current="true"><i className='fa fa-user fe-3'></i><span className='float-end'>Users</span></Link>
                <Link to="/admin/checkouts" className="list-group-item list-group-item-action" aria-current="true"><i className='fa fa-shopping-bag fe-3'></i><span className='float-end'>Checkouts</span></Link>
                <Link to="/admin/contactus" className="list-group-item list-group-item-action" aria-current="true"><i className='fa fa-phone fe-3'></i><span className='float-end'>Contact Us</span></Link>
            </div>
        </>
    )
}
