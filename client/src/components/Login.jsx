import api from '../config/api'
import { useState } from 'react'
import styles from './Background.module.css'
import { useNavigate } from 'react-router-dom'

const Login = ({ logReg, setLogReg }) => {
    const navigate = useNavigate()

    const [eye, setEye] = useState(false)
    const [errors, setErrors] = useState("")
    const [formData, setFormData] = useState({ email: "", password: "" })

    const Eye = () => {
        setEye(!eye)
    }

    const handleChange = (e) => {
        let key = e.target.name;
        let value = e.target.value;
        setFormData({ ...formData, [key]: value })
    }

    const submitHandle = (e) => {
        e.preventDefault()
        api.post('/api/login', {
            email: formData.email,
            password: formData.password
        })
            .then(() => {
                navigate('/dashboard')
            }).catch((error) => {
                console.log('login error, clientside', error)
                setErrors(error.response.data.error)
            })
    }

    return (
        // <div className={styles.animatedGradient}>
        <div className='p-0 m-0 col-12 row justify-content-center align-items-center'>
            {/* <p className='pt-5 text-white col ' style={{fontFamily:'fantasy', fontSize:56}}>moodRING</p> */}
            {errors && <span className='text-danger h4'>{errors}</span>}<br />
            <form className='p-3 pt-5 col-12 row justify-content-center align-items-center' onSubmit={submitHandle}>
                <div className='p-4 col-10'>
                    <label className='text-white form-label h5'>Email:</label>
                    <input type="text" name="email" autoComplete='email' onChange={(e) => handleChange(e)} value={formData.email} className='form-control' />
                </div>
                <div className='p-4 col-10'>
                    <label className='text-white form-label h5'>Password:</label>
                    <div className='col-12'>
                        <div className='m-0 row justify-content-end align-items-center col-12'>
                            <input type={eye ? "text" : 'password'} name="password" autoComplete='password' onChange={(e) => handleChange(e)} value={formData.password} className='form-control' />
                            <div className='position-absolute col-1' style={{ right: 125 }}>
                                <i onClick={Eye} className={`fa ${eye ? "fa-eye-slash" : "fa-eye"}`} style={{ cursor: 'pointer', fontSize: '25px', }}></i>
                            </div>
                        </div>
                    </div>
                    {/* {errors && <span className='text-warning'>{errors}</span>}<br/> */}
                </div>
                <div className='p-4 m-2 col-10'>
                    <button className='btn btn-danger btn-lg' type='submit'>Login</button>
                </div>
            </form>
            <p onClick={() => setLogReg(false)} className='text-white h5'>Not yet registered? Click here to register.</p>
        </div>
    )
}

export default Login