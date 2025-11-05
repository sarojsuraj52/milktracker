import React, { useEffect, useState } from "react";
import { makeStyles } from "@mui/styles";
import { Modal } from "@mui/material";
import Avatar from "@mui/material/Avatar";
import { useMediaQuery } from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";

const useStyles = makeStyles((theme) => ({
  modal: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    "& .MuiBackdrop-root": {
      backgroundColor: "rgba(0, 0, 0, 0)", // You can adjust the alpha value to control transparency
    },
  },
  modalContent: {},
}));

const ImageModal = ({ open, onClose, imageSrc, device }) => {
  const classes = useStyles();
  const isSmallScreen = useMediaQuery("(max-width: 600px)");

  return (
    <AnimatePresence mode="sync">
      {open && (
        <Modal
          component={motion.div}
          animate={{ backdropFilter: "blur(13px", WebkitBackdropFilter:"blur(13px" }}
          exit={{ backdropFilter: "blur(0px)" ,  WebkitBackdropFilter:"blur(0px)"}}
          transition={{ duration: 0.4 }}
          layout="position"
          open={open}
          onClose={onClose}
          className={classes.modal}
        >
          <motion.div className={classes.modalContent}>
            <Avatar
              component={motion.span}
              initial={{ scale: 0.85, opacity: 0, y: -50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{
                scale: 0.85,
                opacity: 0,
                y: -50,
                transition: { duration: 0.3, type: "spring" },
              }}
              transition={{ type: "spring", damping: 12, stiffness: 150 }}
              // transition={{ duration: 0.5 }}
              layout="position"
              alt={"Raja Meena"}
              src={imageSrc}
              style={{
                width: isSmallScreen ? "18.5rem" : "30rem",
                height: isSmallScreen ? "18.5rem" : "30rem",
              }}
            />
          </motion.div>
        </Modal>
      )}
    </AnimatePresence>
  );
};

export default React.memo(ImageModal);
