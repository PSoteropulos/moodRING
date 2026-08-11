import NavBar from './NavBar'
import api from '../config/api'
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

const NotFoundLogged = () => {
    const [loggedUser, setLoggedUser] = useState("")

    useEffect(() => {
        api.get('/api/getLoggedUser')
            .then((res) => (
                setLoggedUser({ id: res.data.user._id, username: res.data.user.username })
            )).catch((err) => (
                console.log(err)
            ))
    }, [])

    return (
        <div className='p-0 m-0 container-fluid no-gutters'>
            <NavBar username={loggedUser.username} />
            <div className='row justify-content-center'>
                <p className='m-5 text-white col-8 row justify-content-center h2'> <span>The page you are looking for does not exist, or is unauthorized. Please click <Link className='' to='/dashboard'>here</Link> to return home.</span></p>
            </div>
        </div>
    )
}

export default NotFoundLogged