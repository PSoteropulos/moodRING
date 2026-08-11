import api from '../config/api'
import { useState, useContext } from 'react'
import { UserContext } from "../contexts/UserContext";

const Search = ({ formData, setFormData, pickingTrack, setPickingTrack }) => {
    const { width } = useContext(UserContext);

    const [searchResults, setSearchResults] = useState([])
    const [trackSelected, setTrackSelected] = useState(false)

    async function search(e) {
        e.preventDefault()

        const limit = width > 600 ? 6 : 3

        try {
            const res = await api.get('/api/spotify/search', {
                params: {
                    track: formData.trackSearch,
                    artist: formData.artistSearch || undefined,
                    limit
                }
            })
            setSearchResults(res.data)
        } catch (err) {
            console.log(err)
        }
        setPickingTrack(true)
    }

    const handleChange = (e) => {
        let key = e.target.name;
        let value = e.target.value;
        setFormData({ ...formData, [key]: value })
    }


    const handleTrackSelect = (uri) => {
        setFormData({ ...formData, trackURI: uri })
        setPickingTrack(false)
        setTrackSelected(true)
    }


    const handleTrackChange = () => {
        setPickingTrack(true)
        setTrackSelected(false)
        setFormData({ ...formData, trackURI: '' })
    }

    return (
        <>
            {width > 600 ?
                // desktop
                <>
                    <div className='container-fluid row justify-content-center'>
                        <div className='col-10 row justify-content-center'>
                            {!trackSelected ?
                                <form
                                    className="p-3 row col rounded-4 justify-content-center" onSubmit={search}>
                                    <div className='p-2 col-6 row justify-content-center'>
                                        <div className='p-2 col'>
                                            <p className='p-2 text-white h3'>What's your song?</p>
                                        </div>
                                        <div className="w-100"></div>
                                        <div className='p-2 col'>
                                            <label className='p-2 text-white form-label h5'>Track Name</label>
                                            <input type="text" name="trackSearch" className='form-control' onChange={(e) => handleChange(e)} value={formData.trackSearch} />
                                        </div>
                                        <div className="w-100"></div>
                                        <div className='p-2 col'>
                                            <label className='p-2 text-white form-label h5'>Artist (Optional)</label>
                                            <input type="text" name="artistSearch" className='form-control' onChange={(e) => handleChange(e)} value={formData.artistSearch} />
                                        </div>
                                    </div>
                                    <div className='pt-4 col-12'>
                                        <button type='submit' className='btn btn-lg btn-danger'>Search</button>
                                    </div>
                                </form>
                                :
                                <div className="p-4 row col rounded-4 justify-content-center">
                                    <div className='p-3 col row justify-content-center align-items-center'>
                                        <iframe className='col-10' style={{ borderRadius: 14 }} src={`https://open.spotify.com/embed/track/${formData.trackURI.replace('spotify:track:', '')}?utm_source=generator`} width="100%" height='232' frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
                                    </div>
                                    <div className='pt-5 col-12'>
                                        <p className='text-info h4' onClick={() => handleTrackChange()}>Click here to change your song.</p>
                                    </div>
                                </div>
                            }
                        </div>
                        {pickingTrack &&
                            <div className='row justify-content-center'>
                                <div style={{ position: 'fixed', top: '8vh', minHeight: '75vh', width: '75%', zIndex: 1, background: 'rgba(0,0,0,0.95)' }} className='p-1 rounded-4 col-12 row justify-content-center' >\
                                    <div className='p-2 row justify-content-end position-absolute'>
                                        <p className='text-white col-1 row justify-content-center h1' style={{ cursor: 'pointer' }} onClick={() => setPickingTrack(false)}>x</p>
                                    </div>
                                    {searchResults.length > 0 ?
                                        <>
                                            {searchResults.map((info, index) => (
                                                <div style={{ background: 'rgba(100,100,100,0.1)' }} className='m-2 text-white col-8 row rounded-4' key={index}>
                                                    <div className='p-3 col row justify-content-center align-items-center'>
                                                        <iframe className='col-10' style={{ borderRadius: 14 }} src={`https://open.spotify.com/embed/track/${info.uri.replace('spotify:track:', '')}?utm_source=generator`} width="100%" height='80' frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
                                                    </div>
                                                    <div className='p-3 col row align-items-center justify-content-center'>
                                                        <div className='col'>
                                                            <p className='text-white h6'>
                                                                {info.name} by {info.artists[0].name}
                                                            </p>
                                                            <button className='btn btn-danger' onClick={() => handleTrackSelect(info.uri)}>Select this track</button>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </>
                                        :
                                        <div className='row align-items-center justify-content-center'>
                                            <p className='col-6 text-danger h2'>No tracks found. Please refine your search.</p>
                                        </div>
                                    }
                                </div>
                            </div>
                        }
                    </div>
                </>
                :
                // mobile
                <>
                    <div className='p-0 m-0 container-fluid row align-items-center justify-content-center'>
                        <div className='col-12 row justify-content-center'>
                            {!trackSelected ?
                                <form
                                    className="p-1 m-0 row rounded-4 justify-content-center" onSubmit={search}>
                                    <div className='p-2 col-12 row justify-content-center'>
                                        <div className='p-0 col'>
                                            <p className='p-1 text-white h3'>What's your song?</p>
                                        </div>
                                        <div className="w-100"></div>
                                        <div className='p-1 col'>
                                            <label className='p-0 text-white form-label h5'>Track Name</label>
                                            <input type="text" name="trackSearch" className='form-control' onChange={(e) => handleChange(e)} value={formData.trackSearch} />
                                        </div>
                                        <div className="w-100"></div>
                                        <div className='p-1 col'>
                                            <label className='p-0 text-white form-label h5'>Artist (Optional)</label>
                                            <input type="text" name="artistSearch" className='form-control' onChange={(e) => handleChange(e)} value={formData.artistSearch} />
                                        </div>
                                    </div>
                                    <div className='p-2 col'>
                                        <button type='submit' className='btn btn-danger'>Search</button>
                                    </div>
                                </form>
                                :
                                <div className="p-0 row col-12 rounded-4 justify-content-center">
                                    <div className='p-1 col row justify-content-center align-items-center'>
                                        <iframe className='col-12' style={{ borderRadius: 14 }} src={`https://open.spotify.com/embed/track/${formData.trackURI.replace('spotify:track:', '')}?utm_source=generator`} width="100%" height='80' frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
                                    </div>
                                    <div className='p-1 col-12'>
                                        <p className='text-info h4' onClick={() => handleTrackChange()}>Click here to change your song.</p>
                                    </div>
                                </div>
                            }
                        </div>
                        {pickingTrack &&
                            <div className='row justify-content-center'>
                                <div style={{ position: 'fixed', top: '6vh', height: '84vh', width: '90%', zIndex: 1, background: 'rgba(0,0,0,0.95)' }} className='p-1 rounded-4 col-12 row justify-content-center' >
                                    <div className='p-2 pt-0 row justify-content-end position-absolute'>
                                        <p className='text-white col-1 row justify-content-center h1' style={{ cursor: 'pointer' }} onClick={() => setPickingTrack(false)}>x</p>
                                    </div>
                                    {searchResults.length > 0 ?
                                        <>
                                            {searchResults.map((info, index) => (
                                                <div style={{ background: 'rgba(200,200,200,0.15' }} className='p-1 m-2 text-white col-11 row rounded-4 justify-content-center align-items-center' key={index}>
                                                    <div className='col-12 row justify-content-center align-items-center'>
                                                        <p className='text-white h6'>
                                                            {info.name} by {info.artists[0].name}
                                                        </p>
                                                    </div>
                                                    <div className='p-1 col-12 row justify-content-center align-items-center'>
                                                        <iframe className='col-12' style={{ borderRadius: 14 }} src={`https://open.spotify.com/embed/track/${info.uri.replace('spotify:track:', '')}?utm_source=generator`} width="100%" height='80' frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
                                                    </div>
                                                    <div className='p-1 col-12 row align-items-center justify-content-center'>
                                                        <div className=''>
                                                            <button className='btn btn-danger' onClick={() => handleTrackSelect(info.uri)}>Select this track</button>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </>
                                        :
                                        <div className='row align-items-center justify-content-center'>
                                            <p className='col-6 text-danger h2'>No tracks found. Please refine your search.</p>
                                        </div>
                                    }
                                </div>
                            </div>
                        }
                    </div>
                </>

            }
        </>
    )
}

export default Search
