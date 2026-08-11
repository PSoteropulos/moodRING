import { useState, useEffect, useContext } from "react";
import { UserContext } from "../contexts/UserContext";
import api from "../config/api";
import { useNavigate, useParams } from "react-router-dom";
import styles from "../components/Background.module.css";
import Orb from "../components/Orb";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import NotFound from "../components/NotFound";

const EditMood = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { loggedUser, setLoggedUser, width } = useContext(UserContext);


  const [errors, setErrors] = useState({});
  const [notFoundError, setNotFoundError] = useState("");
  const [formData, setFormData] = useState({
    trackURI: "",
    hueRotateValue: 0,
    saturateValue: 100,
    brightnessValue: 75,
    moodDescription: "",
  });

  const modifiedTrackURI = formData.trackURI.replace("spotify:track:", "");

  const handleChange = (e) => {
    let key = e.target.name;
    let value = e.target.value;
    setFormData({ ...formData, [key]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    api
      .put(`/api/update/${id}`, {
        moodDescription: formData.moodDescription,
        hueRotateValue: formData.hueRotateValue,
        brightnessValue: formData.brightnessValue,
        saturateValue: formData.saturateValue,
        postedBy: loggedUser.username,
      })
      .then(() => {
        navigate("/dashboard");
      })
      .catch((err) => {
        console.log(err);
        setErrors(err.response.data.errors);
      });
  };

  useEffect(() => {
    api
      .get(`/api/mood/${id}`)
      .then((res) => {
        setFormData(res.data);
      })
      .catch((err) => {
        console.log(err);
        setNotFoundError("A mood with that ID does not exist.");
      });
  }, []);

  return (
    <>
      {!loggedUser ? (
        <NotFound />
      ) : (
        <div className="p-0 m-0 container-fluid no-gutters">
          <NavBar />
          {notFoundError ? (
            <p className="m-3 text-white h2">
              The entry you are looking for does not exist.
            </p>
          ) : (
            <>
              {/* <p className='m-3 text-white h2'>Edit a Mood</p> */}
              <div className="p-4 col-12 row justify-content-center align-items-center">
                <form
                  style={{ background: "rgba(100,100,100,0.2)" }}
                  className="p-3 col-10 rounded-4"
                  onSubmit={handleSubmit}
                >
                  <div className="m-1 col row justify-content-center align-items-center">
                    <div className="p-0 col-5">
                      <iframe
                        style={{ borderRadius: 14 }}
                        src={`https://open.spotify.com/embed/track/${modifiedTrackURI}?utm_source=generator`}
                        width="100%"
                        height="152"
                        frameBorder="0"
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                        loading="lazy"
                      ></iframe>
                    </div>
                    {/* <div style={{minHeight:'20vh'}} className='m-3 mb-3 col-4 justify-content-center row align-items-evenly'>
                                    <label className='p-2 text-white form-label h4'>Track URI:</label>
                                    <input type="text" name="trackURI" className='m-1 form-control' onChange={(e)=>handleChange(e)} value={formData.trackURI}/>
                                    {errors.trackURI && <span className='m-1 text-danger h5'>{errors.trackURI.message}</span>}<br/>
                                    <p className='mt-4 text-secondary h5 col-9' onMouseOver={()=>setDisplayTooltip(true)} >Where do I get this?</p>
                            </div> */}
                    {/* <div style={{minHeight:'20vh'}}className='m-3 mb-3 col-4 row align-items-evenly'>
                                <label className='p-2 text-white form-label h4'>Mood Description:</label>
                                <input type="text" name="moodDescription"className='m-1 form-control' onChange={(e)=>handleChange(e)} value={formData.moodDescription}/>
                                {errors.moodDescription && <span className='m-1 text-danger h5'>{errors.moodDescription.message}</span>}<br/>
                                <p className='mt-4 opacity-0 h5' >_</p>                            
                            </div> */}
                    <div
                      style={{ minHeight: "20vh" }}
                      className="m-3 mb-3 col-5 row align-items-evenly"
                    >
                      <label className="p-2 text-white form-label h4">
                        How does this track make you feel?
                      </label>
                      <p className="pb-2 opacity-0 h6 col-6">
                        What is this? Click here for instructions to get the
                        URI.
                      </p>
                      <input
                        type="text"
                        name="moodDescription"
                        className="m-1 form-control"
                        onChange={(e) => handleChange(e)}
                        value={formData.moodDescription}
                      />
                      {errors.moodDescription && (
                        <span className="m-2 text-danger h5">
                          {errors.moodDescription.message}
                        </span>
                      )}
                      <br />
                    </div>

                    {/* <div className='mb-4 col-6'>
                                <label className='pt-2 text-white form-label h4'>Mood Color:</label>
                                {errors.hueRotateValue && <span className='text-danger h4'>{errors.hueRotateValue.message}</span>}<br/>
                                {errors.brightnessValue && <span className='text-danger h4'>{errors.brightnessValue.message}</span>}<br/>
                                {errors.saturateValue && <span className='text-danger h4'>{errors.saturateValue.message}</span>}<br/>
                                <div>
                                    <Orb formData={formData} setFormData={setFormData}/>
                                </div>
                            </div>

                            <div className='mt-5'>
                                <button type='submit' className='btn btn-lg btn-danger'>Edit Mood</button>
                            </div> */}

                    <div className="mt-4 col-6 d-flex">
                      <div className="col-12 justify-content-center">
                        <label className="text-white form-label h4">
                          What color do you associate with this emotion or
                          track?
                        </label>
                        {errors.hueRotateValue && (
                          <span className="text-danger h4">
                            {errors.hueRotateValue.message}
                          </span>
                        )}
                        <br />
                        {errors.brightnessValue && (
                          <span className="text-danger h4">
                            {errors.brightnessValue.message}
                          </span>
                        )}
                        <br />
                        {errors.saturateValue && (
                          <span className="text-danger h4">
                            {errors.saturateValue.message}
                          </span>
                        )}
                        <br />
                        <div>
                          <Orb
                            size={"75%"}
                            formData={formData}
                            setFormData={setFormData}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-4">
                      <button type="submit" className="btn btn-lg btn-danger">
                        Edit This Mood
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </>
          )}
          <Footer />
        </div>
      )}
    </>
  );
};

export default EditMood;
