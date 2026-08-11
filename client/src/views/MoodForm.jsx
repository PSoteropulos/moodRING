import api from "../config/api";
import Orb from "../components/Orb";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import Search from "../components/Search";
import NotFound from "../components/NotFound";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../contexts/UserContext";
import { useState, useEffect, useContext } from "react";
import styles from "../components/Background.module.css";

const MoodForm = () => {
  const navigate = useNavigate();
  const { loggedUser, setLoggedUser, width } = useContext(UserContext);

  const [errors, setErrors] = useState({});
  const [pickingTrack, setPickingTrack] = useState(false);
  const [formData, setFormData] = useState({
    trackURI: "",
    trackSearch: "",
    artistSearch: "",
    hueRotateValue: 0,
    saturateValue: 100,
    brightnessValue: 75,
    moodDescription: "",
  });

  const handleChange = (e) => {
    let key = e.target.name;
    let value = e.target.value;
    setFormData({ ...formData, [key]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let modifiedTrackURI = formData.trackURI.replace("spotify:track:", "");

    api
      .post("/api/addMood", {
        trackURI: modifiedTrackURI,
        moodDescription: formData.moodDescription,
        hueRotateValue: formData.hueRotateValue,
        brightnessValue: formData.brightnessValue,
        saturateValue: formData.saturateValue,
        postedBy: loggedUser.username,
        postedByID: loggedUser.id,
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
      .get("/api/getLoggedUser")
      .then((res) =>
        setLoggedUser({
          id: res.data.user._id,
          username: res.data.user.username,
        })
      )
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      {!loggedUser ? (
        <NotFound />
      ) : (
        <div
          className="p-0 m-0 container-fluid no-gutters"
        >
          <NavBar />
          {/* <p className='m-3 text-white h2'>Log a Mood</p> */}
          <div className="p-4 col-12 row justify-content-center align-items-center">
            <p className="pb-2 text-white h2">Add a new mood</p>
            <div
              style={{ background: "rgba(100,100,100,0.1)" }}
              className="p-3 col-10 row justify-content-center rounded-4"
            >
              <div className="mt-3 row col-12 justify-content-center">
                <div
                  style={{ background: "rgba(100,100,100,0.1)" }}
                  className="row col-10 rounded-4 justify-content-center"
                >
                  <Search
                    formData={formData}
                    setFormData={setFormData}
                    pickingTrack={pickingTrack}
                    setPickingTrack={setPickingTrack}
                  />
                </div>
                {errors.trackURI && (
                  <p className=" col-8 text-danger h5">
                    {errors.trackURI.message}
                  </p>
                )}
              </div>

              <form onSubmit={handleSubmit}>
                <div className="m-1 col row justify-content-center align-items-center">
                  <div
                    style={{ background: "rgba(100,100,100,0.1)" }}
                    className="p-4 mt-4 col-10 row align-items-center justify-content-center rounded-4"
                  >
                    <label className="p-1 text-white form-label h4">
                      How does this track make you feel?
                    </label>
                    <div className="p-2 col-6">
                      <input
                        type="text"
                        name="moodDescription"
                        className="form-control"
                        onChange={(e) => handleChange(e)}
                        value={formData.moodDescription}
                      />
                    </div>
                  </div>
                  {errors.moodDescription && (
                    <span className="text-danger h5">
                      {errors.moodDescription.message}
                    </span>
                  )}
                  <br />

                  <div className="w-100"></div>

                  <div
                    style={{ background: "rgba(100,100,100,0.1)" }}
                    className="p-4 mt-4 col-10 row rounded-4 justify-content-center align-items-center"
                  >
                    <div className="col-12 justify-content-center">
                      <label className="text-white form-label h4">
                        What color do you associate with this emotion or track?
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
                      <Orb
                        size={"75%"}
                        formData={formData}
                        setFormData={setFormData}
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <button type="submit" className="btn btn-lg btn-danger">
                      Add Your Mood
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <Footer />
        </div>
      )}
    </>
  );
};

export default MoodForm;
