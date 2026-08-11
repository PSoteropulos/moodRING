import { Link } from 'react-router-dom'

const NotFound = () => {
    return (
        <div className='row justify-content-center'>
            <p className='m-5 text-white col-8 row justify-content-center h2'><span>The page you are looking for does not exist, or is unauthorized. Please click <Link to='/'>here</Link> to log in.</span></p>
        </div>
    )
}

export default NotFound