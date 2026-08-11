import { authenticate } from '../config/jwt.config.js'
import MoodController from '../controllers/mood.controller.js'

export default (app) => {
    app.get('/api/allMoods', MoodController.getAllMoods)
    app.get('/api/mood/:id', authenticate, MoodController.getOneMood)
    app.post('/api/addMood', authenticate, MoodController.addMood)
    app.put('/api/update/:id', authenticate, MoodController.updateMood)
    app.delete('/api/delete/:id', authenticate, MoodController.deleteMood)
}
