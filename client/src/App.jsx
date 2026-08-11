import "./App.css";
import api from "./config/api";
import Landing from "./views/Landing";
import EditMood from "./views/EditMood";
import MoodForm from "./views/MoodForm";
import ViewUser from "./views/ViewUser";
import Dashboard from "./views/Dashboard";
import { useState, useEffect } from "react";
import NotFound from "./components/NotFound";
import LandingMobile from "./views/LandingMobile";
import EditMoodMobile from "./views/EditMoodMobile";
import MoodFormMobile from "./views/MoodFormMobile";
import ViewUserMobile from "./views/ViewUserMobile";
import { UserContext } from "./contexts/UserContext";
import DashboardMobile from "./views/DashboardMobile";
import styles from "./components/Background.module.css";
import { BrowserRouter, Routes, Route, Navigate, Form } from "react-router-dom";

function App() {
  const [loggedUser, setLoggedUser] = useState("");
  const [width, setWidth] = useState(window.innerWidth)

  useEffect(() => {
    let windowResize = () => {
      setWidth(window.innerWidth)
    };
    window.addEventListener("resize", windowResize);
    api
      .get("/api/getLoggedUser")
      .then((res) =>
        setLoggedUser({
          id: res.data.user._id,
          username: res.data.user.username,
        })
      )
      .catch((err) => console.log(err));
    return () => window.removeEventListener('resize', windowResize)
  }, []);

  return (
    <div className={`App ${styles.animatedGradient}`}>
      <UserContext.Provider value={{ loggedUser, setLoggedUser, width, setWidth }}>
        <BrowserRouter>
          <Routes>
            {width > 600 ?
              <>
                <Route exact path="/" element={<Landing />} />
                <Route path="/form" element={<MoodForm />} />
                <Route path="/dashboard" element={<Dashboard />} />
                {/* <Route path="/onemood/:id" element={<OneMood />} /> */}
                <Route path="/edit/:id" element={<EditMood />} />
                <Route path="/view/:username" element={<ViewUser />} />
                <Route path="*" element={<NotFound />} />
              </>
              :
              <>
                <Route exact path="/" element={<LandingMobile />} />
                <Route path="/form" element={<MoodFormMobile />} />
                <Route path="/dashboard" element={<DashboardMobile />} />
                {/* <Route path="/onemood/:id" element={<OneMood />} /> */}
                <Route path="/edit/:id" element={<EditMoodMobile />} />
                <Route path="/view/:username" element={<ViewUserMobile />} />
                <Route path="*" element={<NotFound />} />
              </>
            }

          </Routes>
        </BrowserRouter>
      </UserContext.Provider>
    </div>
  );
}

export default App;
