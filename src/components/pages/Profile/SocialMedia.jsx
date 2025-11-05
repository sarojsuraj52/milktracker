import React from "react";
import { makeStyles } from "@mui/styles";
import { IconButton } from "@mui/material";
import { Facebook, Instagram } from "@mui/icons-material";
import { motion } from "framer-motion";

const useStyles = makeStyles((theme) => ({
  socialIcons: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  iconButton: {
    margin: "1rem",
    transition: "color 0.3s",
    "&:hover": {
      color: "#1976d2",
    },
  },
  largeIcon: {
    fontSize: "2rem !important", // Increase the font size as per your preference
  },
}));

const SocialMedia = () => {
  const classes = useStyles();

  return (
    <div className={classes.socialIcons}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.3 }}
      >
        <IconButton
          className={classes.iconButton}
          component="a"
          href="https://www.facebook.com/raja.meena.1238292"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Facebook className={classes.largeIcon} />
        </IconButton>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.3 }}
      >
        <IconButton
          className={classes.iconButton}
          component="a"
          href="https://www.instagram.com/its_.raj___/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Instagram className={classes.largeIcon} />
        </IconButton>
      </motion.div>
    </div>
  );
};

export default SocialMedia;
