import React, { useState } from "react";
import { makeStyles } from "@mui/styles";
import { Typography, Button, TextField } from "@mui/material";
import { AnimatePresence, motion } from "framer-motion";
import Avatar from "@mui/material/Avatar";
import profileImage from "../../../assets/profile.jpg";
import SocialMedia from "./SocialMedia";
import { useMediaQuery } from "@mui/material";
import "./Profile.css";
import ImageModal from "./ImageModal";

const Profile = ({ device }) => {
  const isSmallScreen = useMediaQuery("(max-width: 600px)");

  const useStyles = makeStyles({
    container: {
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      marginBottom: "5rem",
    },
    title: {
      fontSize: "1.8rem !important",
      fontWeight: "bold",
      marginBottom: "2rem",
    },
    form: {
      display: "flex",
      flexDirection: "column",
      gap: "1rem",
      width: "300px",
    },
    input: {
      fontSize: "1.2rem",
    },
    button: {
      fontSize: "1.2rem",
      fontWeight: "bold",
    },
    imageContainer: {
      position: "relative",
      width: "300px",
      height: "300px",
      overflow: "hidden",
    },
    hr: {
      border: "none",
      borderBottom: "1px solid #c3c6c9",
      width: "80%",
      margin: "1rem 0",
    },
  });

  const classes = useStyles();
  const [open, setOpen] = useState(false);
  const imageURL = profileImage;

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div className={classes.container}>
      <ImageModal
        open={open}
        onClose={handleClose}
        imageSrc={imageURL}
        device={device}
      />

      <div
        style={{
          display: "flex",
          height: "15rem",
          width: "100%",
          marginBottom: isSmallScreen ? "-7.5rem" : "-8.3rem",
          backgroundImage: "linear-gradient(60deg,#00baff,#03d45d)",
        }}
      ></div>
      {/* <Shapes /> */}
      <motion.div
        initial={{ scale: 0.7, opacity: 0.5 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ damping: 1, stiffness: 1, duration: 0.4 }}
        style={{
          // border: "1px solid #c3c6c9",
          padding: "0.5rem",
          borderRadius: "100%",
          marginBottom: "0.8rem",
          backgroundColor: "white",
        }}
      >
        <Avatar
          component={motion.span}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: isSmallScreen ? 0.85 : 1 }}
          onClick={handleOpen}
          alt={"Raja Meena"}
          src={profileImage}
          style={{
            width: isSmallScreen ? "11.5rem" : "14rem",
            height: isSmallScreen ? "11.5rem" : "14rem",
            willChange: "scale", // Add this line to improve performance
            cursor: "pointer",
          }}
        />
      </motion.div>

      <Typography
        component={motion.p}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1, duration: 0.3 }}
        variant="h5"
      >
        Raja Meena
      </Typography>
      <SocialMedia />
      <br />
      <hr className={classes.hr} />
      <Typography variant="h5" className={classes.title}>
        Accounts & Settings
      </Typography>
      <br />
      <form className={classes.form}>
        <TextField label="Name" variant="outlined" className={classes.input} />
        <TextField label="Email" variant="outlined" className={classes.input} />
        <TextField
          label="Password"
          variant="outlined"
          type="password"
          className={classes.input}
        />
        <Button
          component={motion.div}
          whileTap={{ scale: 0.7, transition: { duration: 0.3 } }}
          whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
          variant="contained"
          color="primary"
          className={classes.button}
        >
          Save Changes
        </Button>
      </form>
    </div>
  );
};

export default React.memo(Profile);
