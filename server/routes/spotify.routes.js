import { authenticate } from '../config/jwt.config.js'
import SpotifyController from '../controllers/spotify.controller.js'

export default (app) => {
    app.get('/api/spotify/search', authenticate, SpotifyController.search)
}
