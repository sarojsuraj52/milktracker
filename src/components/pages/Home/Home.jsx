import React from "react";
import { makeStyles } from "@mui/styles";
import { Typography, Button, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "./Home.css";

const useStyles = makeStyles({
  container: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: "0rem 1.2rem",
  },
  subtitle: {
    fontSize: "1.35rem !important",
    // marginBottom: "2rem",
    textAlign: "center",
    color: "white",
    textShadow: "2px 2px 4px rgb(95 87 87 / 60%) !important",
  },
  button: {
    fontSize: "1.4rem",
    fontWeight: "bold",
    textTransform: "uppercase",
    borderRadius: "30px",
    padding: "1rem 2.5rem",
    boxShadow: "2px 2px 4px rgba(0, 0, 0, 0.2)",
    zIndex: 1,
    display: "flex",
    justifyContent: "space-between !important",
    marginBottom: "5rem !important",
  },
  logo: {
    fontWeight: "500 !important",
    textShadow: "2px 2px 4px rgb(255 255 255 / 80%) !important",
    // marginBottom: "auto !important",
    // paddingTop:'9rem !important',
  },
});

const Home = () => {
  const AnimatedDiv = () => {
    return (
      <div className="animated-div-container">
        <ul className="cubes">
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
        </ul>
      </div>
    );
  };
  const classes = useStyles();
  const navigate = useNavigate();
  const [translated, setTranslated] = React.useState(false);

  const handleStart = () => {
    navigate("/add");
  };

  const handleToggleTranslation = () => {
    setTranslated((prev) => !prev);
  };

  return (
    // <Box >
    <Box className={classes.container}>
      <br />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          maxWidth: 525,
        }}
      >
        <AnimatedDiv />
        <AnimatedDiv />

        <Typography
          component={motion.span}
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          variant="h2"
          className={classes.logo}
        >
          <br />
          <span style={{ color: "#4A90E2" }}>Milk</span>
          <span style={{ color: "rgb(58 191 89)" }}>Trackr</span>
        </Typography>
        <br />
        <br />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
          onClick={() => setTranslated((prev) => !prev)}
        >
          <Typography
            component={motion.span}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            variant="h5"
            className={classes.subtitle}
          >
            {translated
              ? `आपकी दूध डिलीवरी के प्रबंधन के लिए आधुनिक समाधान,
            मिल्कट्रैकर में आपका स्वागत है, राजा!`
              : `Welcome to MilkTrackr, the
            modern solution for managing your milk deliveries, Raja!`}
          </Typography>
          <br />
          <Typography
            component={motion.span}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            variant="h5"
            className={classes.subtitle}
          >
            {translated
              ? `कागजी रिकॉर्ड को अलविदा कहें और अपनी उंगलियों पर सहज दूध वितरण प्रबंधन का आनंद लें।`
              : `Say goodbye to paper records and enjoy effortless milk delivery management at
              your fingertips.`}
          </Typography>
        </div>
      </div>
      <br />
      <br />
      <br />
      <br />

      <Button
        component={motion.div}
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        layout="position"
        whileTap={{ scale: 0.7, transition: { duration: 0.3 } }}
        whileHover={{
          // scale: 1.1,
          width: "175px",
          transition: { duration: 0.15 },
        }}
        variant="contained"
        color="primary"
        className={classes.button}
        onClick={handleStart}
      >
        <div style={{ whiteSpace: "nowrap" }}>Get Started</div>
        <div>&nbsp;➜</div>
      </Button>
    </Box>
    // </Box>
  );
};

export default Home;
