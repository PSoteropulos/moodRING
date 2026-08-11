import UserController from '../controllers/user.controller.js'
import { authenticate, isLoggedIn } from '../config/jwt.config.js'

export default (app) => {
    app.post('/api/register', UserController.registerUser)
    app.post('/api/login', UserController.loginUser)
    app.get('/api/getLoggedUser', isLoggedIn)
    app.get('/api/logout', UserController.logOutUser) //should be a POST request
    app.get('/api/view/:username', authenticate, UserController.getAllMoodsByUser)
}
