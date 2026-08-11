import { useState } from 'react'
import api from '../config/api'
import { useNavigate } from 'react-router-dom'
import styles from './Background.module.css'

const Register = ({ logReg, setLogReg }) => {
    const navigate = useNavigate()

    const [eye, setEye] = useState(false)
    const [errors, setErrors] = useState({})
    const [confEye, setConfEye] = useState(false)
    const [formData, setFormData] = useState({ username: "", email: "", password: "", confirmPassword: "" })

    const Eye = () => {
        setEye(!eye)
    }

    const ConfEye = () => {
        setConfEye(!confEye)
    }

    const handleChange = (e) => {
        let key = e.target.name;
        let value = e.target.value;
        setFormData({ ...formData, [key]: value })
    }

    const submitHandle = (e) => {
        e.preventDefault()
        api.post('/api/register', {
            username: formData.username,
            email: formData.email,
            password: formData.password,
            confirmPassword: formData.confirmPassword
        })
            .then(() => {
                navigate('/dashboard')
            }).catch((error) => {
                console.log('register error, clientside', error)
                setErrors(error.response.data.errors)
            })
    }

    return (
        // <div className={styles.animatedGradient}>
        <div className="pt-2 pb-5 m-0 container-fluid no-gutters">
            {/* <p className='pt-5 text-white col ' style={{fontFamily:'fantasy', fontSize:56}}>moodRING</p> */}
            <form className='p-0 m-0 col-12 row justify-content-center align-items-center' onSubmit={submitHandle}>
                <div className='p-1 col-12'>
                    <label className='text-white form-label h5'>Username:</label>
                    <input type="text" name="username" autoComplete='username' onChange={(e) => handleChange(e)} value={formData.username} className='form-control' />
                    {errors.username && <span className='text-danger h6'>{errors.username.message}</span>}<br />
                </div>
                <div className='p-1 col-12'>
                    <label className='text-white form-label h5'>Email:</label>
                    <input type="email" name="email" autoComplete='email' onChange={(e) => handleChange(e)} value={formData.email} className='form-control' />
                    {errors.email && <span className='text-danger h6'>{errors.email.message}</span>}<br />
                </div>
                <div className='p-1 col-12'>
                    <label className='text-white form-label h5'>Password:</label>
                    <div className='col-12'>
                        <div className='m-0 row justify-content-end align-items-center col-12'>
                            <input type={eye ? "text" : 'password'} name="password" onChange={(e) => handleChange(e)} value={formData.password} className='form-control' />
                            <div className='position-absolute col-1' style={{ right: 60 }}>
                                <i onClick={Eye} className={`fa ${eye ? "fa-eye-slash" : "fa-eye"}`} style={{ cursor: 'pointer', fontSize: '25px', }}></i>
                            </div>
                        </div>
                    </div>
                    {/* <input type='password' name="password"  onChange={(e)=>handleChange(e)} value={formData.password} className='form-control'/> */}
                    {errors.password && <span className='text-danger h6'>{errors.password.message}</span>}<br />
                </div>
                <div className='p-1 col-12'>
                    <label className='text-white form-label h5'>Confirm Password:</label>
                    <div className='col-12'>
                        <div className='m-0 row justify-content-end align-items-center col-12'>
                            <input type={confEye ? "text" : 'password'} name="confirmPassword" onChange={(e) => handleChange(e)} value={formData.confirmPassword} className='form-control' />
                            <div className='position-absolute col-1' style={{ right: 60 }}>
                                <i onClick={ConfEye} className={`fa ${confEye ? "fa-eye-slash" : "fa-eye"}`} style={{ cursor: 'pointer', fontSize: '25px', }}></i>
                            </div>
                        </div>
                    </div>
                    {/* <input type="password" name="confirmPassword" onChange={(e)=>handleChange(e)} value={formData.confirmPassword} className='form-control'/> */}
                    {errors.confirmPassword && <span className='text-danger h6'>{errors.confirmPassword.message}</span>}<br />
                </div>
                <div className='p-4 m-0 col-12'>
                    <button className='btn btn-danger btn-lg' type='submit'>Register</button>
                </div>
            </form>
            <p onClick={() => setLogReg(true)} className='text-white h5'>Already registered? Click here to log in.</p>
        </div>
    )
}

export default Register