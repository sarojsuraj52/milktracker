import React, { useState, useEffect } from "react";
import { makeStyles } from "@mui/styles";
import { BottomNavigation, BottomNavigationAction } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import ExploreIcon from "@mui/icons-material/Explore";
import AddBoxIcon from "@mui/icons-material/AddBox";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import Avatar from "@mui/material/Avatar";
import { NavLink, useLocation } from "react-router-dom";
import { Box } from "@mui/material";
import "./Navbar.css";
import { motion } from "framer-motion";
import profileImage from "../assets/profile.jpg";

const useStyles = makeStyles({
  root: {
    zIndex: 10,
    position: "fixed !important",
    bottom: "0 !important",
    width: "100% !important",
    borderTop: "1px solid black",
    height: "60px !important",
    "& .MuiBottomNavigationAction-root": {
      border: "none", // Remove the border
    },
    "& .Mui-selected": {
      outline: "none", // Remove the outline
    },
  },
  Box: {
    display: "flex",
    justifyContent: "space-evenly !important",
    width: "100% !important",
    "@media (min-width: 800px)": {
      // marginLeft: "-6rem !important",
      width: "80% !important",
    },
    "& > div": {
      width: "24.5%",
      // backgroundColor: "rgb(0,0,0,0.5)",
      display: "flex",
      justifyContent: "center",
      // alignItems:'center'

      "& > a": {
        // backgroundColor:'rgb(0,0,0,0.2)',
        width: "100%",
        display: "inherit",
        justifyContent: "inherit",
      },
    },
  },
  buttonIcons: {
    // backgroundColor:'rgb(0,0,0,0.5) !important',
    width: "100%",
    maxWidth: "none !important",
  },
});

const Navbar = () => {
  const location = useLocation();
  const classes = useStyles();
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <BottomNavigation
        className={classes.root}
        value={value}
        onChange={handleChange}
      >
        <Box className={classes.Box}>
          <motion.div
            whileTap={{
              scale: 0.7,
              transition: { duration: 0.3 },
              opacity: 0.4,
            }}
          >
            <NavLink to="/">
              <BottomNavigationAction
                label="Home"
                className={classes.buttonIcons}
                icon={
                  <HomeIcon
                    sx={{
                      color: location.pathname === "/" ? "black" : "inherit",
                      transform:
                        location.pathname === "/" ? "scale(1.18)" : "scale(1)",
                      transition: "all 0.2s",
                      fontSize: "1.75rem",
                    }}
                  />
                }
              />
            </NavLink>
          </motion.div>
          <motion.div
            whileTap={{
              scale: 0.7,
              transition: { duration: 0.3 },
              opacity: 0.4,
            }}
          >
            <NavLink to="/explore">
              <BottomNavigationAction
                label="Explore"
                icon={
                  <ExploreIcon
                    sx={{
                      color:
                        location.pathname === "/explore" ? "black" : "inherit",
                      transform:
                        location.pathname === "/explore"
                          ? "scale(1.18)"
                          : "scale(1)",
                      transition: "all 0.2s",
                      fontSize: "1.75rem",
                    }}
                  />
                }
                className={classes.buttonIcons}
              />
            </NavLink>
          </motion.div>
          <motion.div
            whileTap={{
              scale: 0.7,
              transition: { duration: 0.3 },
              opacity: 0.4,
            }}
          >
            <NavLink to="add">
              <BottomNavigationAction
                label="Add"
                icon={
                  <AddBoxIcon
                    sx={{
                      color: location.pathname === "/add" ? "black" : "inherit",
                      transform:
                        location.pathname === "/add"
                          ? "scale(1.18)"
                          : "scale(1)",
                      transition: "all 0.2s",
                      fontSize: "1.75rem",
                    }}
                  />
                }
                className={classes.buttonIcons}
              />
            </NavLink>
          </motion.div>
          <motion.div
            whileTap={{
              scale: 0.7,
              transition: { duration: 0.3 },
              opacity: 0.4,
            }}
          >
            <NavLink to="profile">
              <BottomNavigationAction
                label="Profile"
                icon={
                  <Avatar
                    alt={"Raja Meena"}
                    src={profileImage}
                    style={{
                      width: "30px",
                      height: "30px",
                      transform:
                        location.pathname === "/profile"
                          ? "scale(1.18)"
                          : "scale(1)",
                      transition: "all 0.2s",
                    }}
                  />
                }
                className={classes.buttonIcons}
              />
            </NavLink>
          </motion.div>
        </Box>
      </BottomNavigation>
    </>
  );
};

export default Navbar;
