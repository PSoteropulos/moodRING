import api from "../config/api";
import { format } from "date-fns";
import Orb from "../components/Orb";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import NotFound from "../components/NotFound";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../contexts/UserContext";
import { useEffect, useState, useContext } from "react";
import styles from "../components/Background.module.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const { loggedUser, setLoggedUser, width } = useContext(UserContext);

  const [list, setList] = useState([]);

  useEffect(() => {
    api
      .get("/api/allMoods")
      .then((res) => {
        setList(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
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

  const dateConvert = (x) => {
    let date = new Date(x);
    // let formattedDate = date.getTparseInt(date.getMonth() + 1) + '/' + date.getDate() + '/' + date.getFullYear()
    return date;
  };

  const deleteHandle = (id) => {
    api
      .delete(`/api/delete/${id}`)
      .then(() => {
        setList(list.filter((mood) => mood._id !== id));
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <>
      {loggedUser ?
        <>
          <div className="p-0 m-0 container-fluid no-gutters">
            {/* // <div className={styles.animatedGradient}> */}
            <NavBar />
            {/* <p className='m-3 text-white h2'>Moods</p> */}
            {/* <div className='flex-wrap d-flex'> */}
            <div className="p-3 col row align-items-center justify-content-center">
              <p className="text-white h2">The Feed</p>
              {list.map((mood, index) => (
                // <div key={index} className="m-3 col-10 row rounded-4 bg-secondary align-items-center justify-content-center">
                <div
                  key={index}
                  style={{
                    background: "rgba(100,100,100,0.1)",
                    minHeight: "30vh",
                  }}
                  className="m-3 col-10 row rounded-4 align-items-center justify-content-center backdrop-blur-md"
                >
                  <div className="p-4 row justify-content-around align-items-center">
                    <div className="col-4">
                      <iframe
                        style={{ borderRadius: 14 }}
                        src={`https://open.spotify.com/embed/track/${mood.trackURI}?utm_source=generator`}
                        width="100%"
                        height="152"
                        frameBorder="0"
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                        loading="lazy"
                      ></iframe>
                    </div>
                    <div className="text-white col-4">
                      <div className="pb-1 h2">
                        <p>{mood.moodDescription}</p>
                      </div>
                      <div className="">
                        {mood.postedBy === loggedUser.username ? (
                          <Link
                            className="h5"
                            style={{ textDecoration: "none" }}
                            to={`/view/${mood.postedBy}`}
                          >
                            You
                          </Link>
                        ) : (
                          <Link
                            className="h5"
                            style={{ textDecoration: "none" }}
                            to={`/view/${mood.postedBy}`}
                          >
                            {mood.postedBy}
                          </Link>
                        )}
                        <p className="">
                          {format(
                            dateConvert(mood.createdAt),
                            "MMM d yyyy h:mmaaa"
                          )}
                        </p>
                      </div>
                      {loggedUser.username === mood.postedBy ? (
                        <div className="pt-1 h6">
                          <button
                            style={{ background: "rgba(100,100,100,0.3)" }}
                            className="m-1 btn btn-sm"
                          >
                            <Link
                              style={{ textDecoration: "none", color: "white" }}
                              to={`/edit/${mood._id}`}
                            >
                              Edit Mood
                            </Link>
                          </button>
                          <button
                            onClick={(e) => deleteHandle(mood._id)}
                            style={{
                              textDecoration: "none",
                              color: "white",
                              background: "rgba(100,100,100,0.3)",
                            }}
                            className="m-1 btn btn-sm"
                          >
                            Delete Mood
                          </button>
                        </div>
                      ) : null}
                    </div>
                    <div className="col-4 d-flex justify-content-start">
                      <div className="col-11">
                        <Orb size={"120%"} formData={mood} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Footer />
          </div>
        </>
        :
        <>
          <div className="p-0 m-0 container-fluid no-gutters">
            {/* // <div className={styles.animatedGradient}> */}
            <NavBar />
            {/* <p className='m-3 text-white h2'>Moods</p> */}
            {/* <div className='flex-wrap d-flex'> */}
            <div className="p-3 col row align-items-center justify-content-center">
              <p className="text-white h2">The Feed</p>
              {list.map((mood, index) => (
                // <div key={index} className="m-3 col-10 row rounded-4 bg-secondary align-items-center justify-content-center">
                <div
                  key={index}
                  style={{
                    background: "rgba(100,100,100,0.1)",
                    minHeight: "30vh",
                  }}
                  className="m-3 col-10 row rounded-4 align-items-center justify-content-center backdrop-blur-md"
                >
                  <div className="p-4 row justify-content-around align-items-center">
                    <div className="col-4">
                      <iframe
                        style={{ borderRadius: 14 }}
                        src={`https://open.spotify.com/embed/track/${mood.trackURI}?utm_source=generator`}
                        width="100%"
                        height="152"
                        frameBorder="0"
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                        loading="lazy"
                      ></iframe>
                    </div>
                    <div className="text-white col-4">
                      <div className="pb-1 h2">
                        <p>{mood.moodDescription}</p>
                      </div>

                      {/* <div className="">
                      {mood.postedBy === loggedUser.username ? (
                        <Link
                          className="h5"
                          style={{ textDecoration: "none" }}
                          to={`/view/${mood.postedBy}`}
                        >
                          You
                        </Link>
                      ) : (
                        <Link
                          className="h5"
                          style={{ textDecoration: "none" }}
                          to={`/view/${mood.postedBy}`}
                        >
                          {mood.postedBy}
                        </Link>
                      )}

                      <p className="">
                        {format(
                          dateConvert(mood.createdAt),
                          "MMM d yyyy h:mmaaa"
                        )}
                      </p>
                    </div> */}

                      {/* {loggedUser.username === mood.postedBy ? (
                      <div className="pt-1 h6">
                        <button
                          style={{ background: "rgba(100,100,100,0.3)" }}
                          className="m-1 btn btn-sm"
                        >
                          <Link
                            style={{ textDecoration: "none", color: "white" }}
                            to={`/edit/${mood._id}`}
                          >
                            Edit Mood
                          </Link>
                        </button>
                        <button
                          onClick={(e) => deleteHandle(mood._id)}
                          style={{
                            textDecoration: "none",
                            color: "white",
                            background: "rgba(100,100,100,0.3)",
                          }}
                          className="m-1 btn btn-sm"
                        >
                          Delete Mood
                        </button>
                      </div>
                    ) : null} */}

                    </div>

                    <div className="col-4 d-flex justify-content-start">
                      <div className="col-11">
                        <Orb size={"120%"} formData={mood} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Footer />
          </div>
        </>
        // <>{list ? <NotFound /> : <div>Loading</div>}</>
      }
    </>
  );
};

export default Dashboard;