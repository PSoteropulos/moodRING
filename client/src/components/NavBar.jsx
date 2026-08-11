import api from "../config/api";
import { useContext, useEffect } from "react";
import { UserContext } from "../contexts/UserContext";
import { NavLink, useNavigate } from "react-router-dom";

const NavBar = () => {
    const navigate = useNavigate();
    const { loggedUser, setLoggedUser, width } = useContext(UserContext);

    const username = loggedUser.username;

    let activeStyle = {
        color: "#DC3545",
    };

    let inActiveStyle = {
        color: "white",
    };

    const logout = (e) => {
        api
            .get("/api/logout")
            .then(() => {
                setLoggedUser("");
                navigate("/");
            })
            .catch((err) => {
                console.log(err);
            });
    };

    return (
        <>
            {loggedUser ?
                <>
                    {width > 600 ?
                        // desktop
                        <>
                            <div
                                className="p-0 m-0 container-fluid no-gutters justify-content-evenly row"
                                style={{ background: "rgba(100,100,100, 0.15)", minHeight: "15vh" }}
                            >
                                <div className="col-4 row justify-content-center align-items-center">
                                    {/* <p className='text-white h4' style={{fontFamily:'fantasy'}}>Welcome to</p> */}
                                    <p
                                        className="p-0 m-0 text-white row justify-content-start"
                                        style={{ fontFamily: "fantasy", fontSize: 58 }}
                                    >
                                        moodRING
                                    </p>
                                    <p
                                        className="p-0 mb-2 text-white h2 row justify-content-start"
                                        style={{ fontFamily: "fantasy" }}
                                    >
                                        {username}
                                    </p>
                                </div>
                                <div className="col-4 row justify-content-end align-items-center">
                                    <div className="row justify-content-end">
                                        <NavLink
                                            to="/dashboard"
                                            className="h5 row justify-content-end"
                                            style={({ isActive }) => (isActive ? activeStyle : inActiveStyle)}
                                        >
                                            The Feed
                                        </NavLink>
                                        <NavLink
                                            to={`/view/${username}`}
                                            className="h5 row justify-content-end"
                                            style={({ isActive }) => (isActive ? activeStyle : inActiveStyle)}
                                        >
                                            Your Moods
                                        </NavLink>
                                        <NavLink
                                            to="/form"
                                            className="h5 row justify-content-end"
                                            style={({ isActive }) => (isActive ? activeStyle : inActiveStyle)}
                                        >
                                            New mood
                                        </NavLink>
                                        <NavLink
                                            to="/"
                                            className="h5 row justify-content-end"
                                            style={inActiveStyle}
                                            onClick={logout}
                                        >
                                            Logout
                                        </NavLink>
                                    </div>
                                </div>
                            </div>
                        </>
                        :
                        // mobile
                        <>
                            <div className="p-0 m-0 container-fluid col-12 no-gutters justify-content-evenly align-items-center row" style={{ background: "rgba(100,100,100, 0.15)", minHeight: "12vh" }}>
                                <div className="col-12 row justify-content-center align-items-center">
                                    <p className="text-white col-6 h1" style={{ fontFamily: "fantasy" }}>moodRING</p>
                                    <p className="text-white col-6 h3" style={{ fontFamily: "fantasy" }}>{username}</p>
                                </div>
                                <div className="col-12 row justify-content-end align-items-center">
                                    <NavLink to="/dashboard" className="h6 col" style={({ isActive }) => (isActive ? activeStyle : inActiveStyle)}>
                                        The Feed
                                    </NavLink>
                                    <NavLink to={`/view/${username}`} className="h6 col" style={({ isActive }) => (isActive ? activeStyle : inActiveStyle)}>
                                        Your Moods
                                    </NavLink>
                                    <NavLink to="/form" className="h6 col" style={({ isActive }) => (isActive ? activeStyle : inActiveStyle)}>
                                        New mood
                                    </NavLink>
                                    <NavLink to="/" className="h6 col" style={inActiveStyle} onClick={logout}>
                                        Logout
                                    </NavLink>
                                </div>
                            </div>
                        </>
                    }
                </>
                :
                <>
                    {width > 600 ?
                        // desktop
                        <>
                            <div
                                className="p-0 m-0 container-fluid no-gutters justify-content-evenly row"
                                style={{ background: "rgba(100,100,100, 0.15)", minHeight: "15vh" }}
                            >
                                <div className="col-4 row justify-content-center align-items-center">
                                    <p
                                        className="p-0 m-0 text-white row justify-content-start"
                                        style={{ fontFamily: "fantasy", fontSize: 58 }}
                                    >
                                        moodRING
                                    </p>
                                    <p
                                        className="p-0 mb-2 text-white h2 row justify-content-start"
                                        style={{ fontFamily: "fantasy" }}
                                    >
                                        Login for the full experience
                                    </p>
                                </div>
                                <div className="col-4 row justify-content-end align-items-center">
                                    <div className="row justify-content-end">
                                        <NavLink
                                            to="/dashboard"
                                            className="h5 row justify-content-end"
                                            style={({ isActive }) => (isActive ? activeStyle : inActiveStyle)}
                                        >
                                            The Feed
                                        </NavLink>

                                        <NavLink
                                            to="/"
                                            className="h5 row justify-content-end"
                                            style={inActiveStyle}
                                        // onClick={logout}
                                        >
                                            Login or Register
                                        </NavLink>

                                    </div>
                                </div>
                            </div>
                        </>
                        :
                        // mobile
                        <>
                            <div className="p-0 m-0 container-fluid col-12 no-gutters justify-content-evenly align-items-center row" style={{ background: "rgba(100,100,100, 0.15)", minHeight: "12vh" }}>
                                <div className="col-12 row justify-content-center align-items-center">
                                    <p className="text-white col-12 h1" style={{ fontFamily: "fantasy" }}>moodRING</p>
                                    <p className="text-white col-12 h4" style={{ fontFamily: "fantasy" }}>Login for the full experience</p>
                                </div>
                                <div className="col-12 row justify-content-end align-items-center">
                                    <NavLink to="/dashboard" className="h6 col" style={({ isActive }) => (isActive ? activeStyle : inActiveStyle)}>
                                        The Feed
                                    </NavLink>

                                    <NavLink to="/" className="h6 col" style={inActiveStyle} onClick={logout}>
                                        Login or Register
                                    </NavLink>

                                </div>
                            </div>
                        </>
                    }
                </>

            }
        </>
    );
};

export default NavBar;
