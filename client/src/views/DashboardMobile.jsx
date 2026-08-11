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
            <div className="p-1 col row align-items-center justify-content-center">
              <p className="text-white h2">The Feed</p>
              {list.map((mood, index) => (
                // <div key={index} className="m-3 col-10 row rounded-4 bg-secondary align-items-center justify-content-center">
                <div
                  key={index}
                  style={{
                    background: "rgba(100,100,100,0.1)",
                    minHeight: "20vh",
                  }}
                  className="m-2 col-11 row rounded-4 align-items-center justify-content-center backdrop-blur-md"
                >
                  <div className="p-0 row justify-content-around align-items-center">
                    <div className="p-1 col-12">
                      <iframe
                        style={{ borderRadius: 14 }}
                        src={`https://open.spotify.com/embed/track/${mood.trackURI}?utm_source=generator`}
                        width="100%"
                        height="80"
                        frameBorder="0"
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                        loading="lazy"
                      ></iframe>
                    </div>
                    <div className="text-white col-12">
                      <div className="p-0 h3">
                        <p>{mood.moodDescription}</p>
                      </div>
                      <div className="m-0 col-12 row justify-content-center align-items-center">
                        {mood.postedBy === loggedUser.username ?
                          <div className="m-0 col-5 row justify-content-center align-items-center">
                            <Link
                              className="m-0 h6 row justify-content-center align-items-center"
                              style={{ textDecoration: "none" }}
                              to={`/view/${mood.postedBy}`}
                            >
                              You
                            </Link>
                          </div>
                          :
                          <div className="m-0 col-5 row justify-content-center align-items-center">
                            <Link
                              className="m-0 h6 row justify-content-center align-items-center"
                              style={{ textDecoration: "none" }}
                              to={`/view/${mood.postedBy}`}
                            >
                              {mood.postedBy}
                            </Link>
                          </div>
                        }
                        <p className="m-0 col-7 row justify-content-center align-items-center">
                          {format(
                            dateConvert(mood.createdAt),
                            "MMM d yyyy h:mmaaa"
                          )}
                        </p>
                      </div>
                      {loggedUser.username === mood.postedBy ? (
                        <div className="">
                          <button style={{ background: "rgba(100,100,100,0.3)" }} className="m-1 btn btn-sm">
                            <Link style={{ textDecoration: "none", color: "white" }} to={`/edit/${mood._id}`}>
                              Edit Mood
                            </Link>
                          </button>
                          <button onClick={(e) => deleteHandle(mood._id)} style={{ textDecoration: "none", color: "white", background: "rgba(100,100,100,0.3)" }} className="m-1 btn btn-sm">
                            Delete Mood
                          </button>
                        </div>
                      ) : null}
                    </div>
                    <div className="p-1 col-10 row align-items-center justify-content-center">
                      <Orb size={"100%"} formData={mood} />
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
            <div className="p-1 col row align-items-center justify-content-center">
              <p className="text-white h2">The Feed</p>
              {list.map((mood, index) => (
                // <div key={index} className="m-3 col-10 row rounded-4 bg-secondary align-items-center justify-content-center">
                <div
                  key={index}
                  style={{
                    background: "rgba(100,100,100,0.1)",
                    minHeight: "20vh",
                  }}
                  className="m-2 col-11 row rounded-4 align-items-center justify-content-center backdrop-blur-md"
                >
                  <div className="p-0 pt-1 row justify-content-around align-items-center">
                    <div className="p-1 col-12">
                      <iframe
                        style={{ borderRadius: 14 }}
                        src={`https://open.spotify.com/embed/track/${mood.trackURI}?utm_source=generator`}
                        width="100%"
                        height="80"
                        frameBorder="0"
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                        loading="lazy"
                      ></iframe>
                    </div>
                    <div className="text-white col-12">
                      <div className="p-0 h3">
                        <p>{mood.moodDescription}</p>
                      </div>
                      <div className="m-0 col-12 row justify-content-center align-items-center">
                        {/* {mood.postedBy === loggedUser.username ? 
                    <div className="m-0 col-5 row justify-content-center align-items-center">
                      <Link
                        className="m-0 h6 row justify-content-center align-items-center"
                        style={{ textDecoration: "none" }}
                        to={`/view/${mood.postedBy}`}
                      >
                        You
                      </Link>
                      </div>
                    : 
                    <div className="m-0 col-5 row justify-content-center align-items-center">
                      <Link
                        className="m-0 h6 row justify-content-center align-items-center"
                        style={{ textDecoration: "none" }}
                        to={`/view/${mood.postedBy}`}
                      >
                        {mood.postedBy}
                      </Link>
                      </div>
                    } */}

                        {/* <p className="m-0 col-7 row justify-content-center align-items-center">
                      {format(
                        dateConvert(mood.createdAt),
                        "MMM d yyyy h:mmaaa"
                      )}
                    </p> */}

                      </div>

                      {/* {loggedUser.username === mood.postedBy ? (
                    <div className="">
                      <button style={{ background: "rgba(100,100,100,0.3)" }} className="m-1 btn btn-sm">
                        <Link style={{ textDecoration: "none", color: "white" }} to={`/edit/${mood._id}`}>
                          Edit Mood
                        </Link>
                      </button>
                      <button onClick={(e) => deleteHandle(mood._id)} style={{textDecoration: "none", color: "white", background: "rgba(100,100,100,0.3)"}} className="m-1 btn btn-sm">
                        Delete Mood
                      </button>
                    </div>
                  ) : null} */}

                    </div>
                    <div className="p-1 col-10 row align-items-center justify-content-center">
                      <Orb size={"100%"} formData={mood} />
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
