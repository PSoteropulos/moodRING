let cachedToken = null
let tokenExpiresAt = 0

async function getAccessToken() {
    if (cachedToken && Date.now() < tokenExpiresAt) {
        return cachedToken
    }

    const response = await fetch('https://accounts.spotify.com/api/token', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: 'grant_type=client_credentials&client_id=' + process.env.SPOTIFY_CLIENT_ID + '&client_secret=' + process.env.SPOTIFY_CLIENT_SECRET
    })
    const data = await response.json()

    cachedToken = data.access_token
    // refresh a little early to avoid using a token right at the edge of expiry
    tokenExpiresAt = Date.now() + (data.expires_in - 60) * 1000

    return cachedToken
}

export default {
    search: async (req, res) => {
        const { track, artist, limit } = req.query

        if (!track) {
            return res.status(400).json({ error: 'track query param is required' })
        }

        try {
            const accessToken = await getAccessToken()

            let query = 'track:' + track
            if (artist) {
                query += ' artist:' + artist
            }

            const searchUrl = 'https://api.spotify.com/v1/search?q=' + encodeURIComponent(query) +
                '&type=track&market=US&limit=' + (limit || 6)

            const spotifyRes = await fetch(searchUrl, {
                headers: {
                    'Authorization': 'Bearer ' + accessToken
                }
            })
            const data = await spotifyRes.json()

            res.json(data.tracks ? data.tracks.items : [])
        } catch (err) {
            console.log(err)
            res.status(500).json({ error: 'Spotify search failed' })
        }
    }
}
