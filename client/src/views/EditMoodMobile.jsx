import api from "../config/api";
import Orb from "../components/Orb";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import NotFound from "../components/NotFound";
import { UserContext } from "../contexts/UserContext";
import { useState, useEffect, useContext } from "react";
import styles from "../components/Background.module.css";
import { useNavigate, useParams } from "react-router-dom";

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
        postedBy: loggedUser.username,
        saturateValue: formData.saturateValue,
        hueRotateValue: formData.hueRotateValue,
        brightnessValue: formData.brightnessValue,
        moodDescription: formData.moodDescription,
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
              <div className="p-1 m-0 mb-5 col-12 row justify-content-center align-items-center">
                <form
                  style={{ background: "rgba(100,100,100,0.1)" }}
                  className="m-1 col-11 row justify-content-center rounded-4"
                  onSubmit={handleSubmit}
                >
                  <div className="m-1 col row justify-content-center align-items-center">
                    <div className="pt-2 col-12">
                      <iframe
                        style={{ borderRadius: 14 }}
                        src={`https://open.spotify.com/embed/track/${modifiedTrackURI}?utm_source=generator`}
                        width="100%"
                        height="80"
                        frameBorder="0"
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                        loading="lazy"
                      ></iframe>
                    </div>
                    <div
                      style={{ minHeight: "20vh" }}
                      className="m-1 col-12 row align-items-evenly"
                    >
                      <label className="p-1 text-white form-label h4">
                        How does this track make you feel?
                      </label>
                      <input
                        type="text"
                        name="moodDescription"
                        className="m-1 form-control"
                        onChange={(e) => handleChange(e)}
                        value={formData.moodDescription}
                      />
                      {errors.moodDescription && (
                        <span className="text-danger h5">
                          {errors.moodDescription.message}
                        </span>
                      )}
                      <br />
                    </div>
                    <div className="p-1 mt-2 col-12 row rounded-4 justify-content-center align-items-center">
                      <div className="col-12 justify-content-center">
                        <label className="text-white form-label h4">
                          What color do you associate with this emotion or
                          track?
                        </label>
                        <br />
                        <div>
                          <Orb
                            size={"100%"}
                            formData={formData}
                            setFormData={setFormData}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-2">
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
