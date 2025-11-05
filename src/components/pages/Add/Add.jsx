import React, { useEffect, useState } from "react";
import { makeStyles } from "@mui/styles";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { Box } from "@mui/material";
import { Autocomplete, Typography } from "@mui/material";
import { postMilk } from "../../../redux/milk";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { editMilk } from "../../../redux/milk";
import { motion } from "framer-motion";
import { useMediaQuery } from "@mui/material";
import ReusableSnackbar from "../../ResuableSnackbar";

const animate = {
  intitial: { opacity: 0, scale: 1.3 },
  animate: { opacity: 1, scale: 1 },
};

const Add = () => {
  // const isSmallScreen = useMediaQuery("(max-width: 600px)");

  const useStyles = makeStyles((theme) => ({
    title: {
      textAlign: "center",
      fontWeight: "500 !important",
      textShadow: "2px 2px 4px rgba(0, 0, 0, 0.2) !important",
    },
    container: {
      margin: "3rem 0",
      width: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      // height: "30rem",
      overflow: "hidden",
    },
    form: {
      width: "100%",
      margin: "1rem auto",
      padding: "0 2rem",
      "@media (min-width: 600px)": {
        maxWidth: "600px",
      },
    },
    formControl: {
      width: "100%",
    },
    date: {
      width: "100%",
    },
  }));

  const dispatch = useDispatch();
  const location = useLocation();
  const [isEdit] = useState(!!location?.state || false);
  const classes = useStyles();
  const [formData, setFormData] = useState(
    location?.state?.data || {
      milkman: null,
      milkLitres: "",
      milkPrice: "",
      selectedDate: null,
    }
  );
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const addMilkError = useSelector((state) => state.postMilk.error);
  const editMilkError = useSelector((state) => state.editMilk.error);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "milkLitres" || name === "milkPrice") {
      setFormData((prevState) => ({
        ...prevState,
        [name]: parseFloat(value, 10),
      }));
    } else {
      setFormData((prevState) => ({
        ...prevState,
        [name]: value,
      }));
    }
  };

  const handleAutocompleteChange = (event, value) => {
    setFormData((prevState) => ({
      ...prevState,
      milkman: value,
    }));
  };

  const handleDateChange = (newValue) => {
    setFormData((prevState) => ({
      ...prevState,
      selectedDate: newValue,
    }));
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEdit) {
      const id = location?.state?.id;
      dispatch(editMilk({ id, data: formData }));
    } else {
      dispatch(postMilk(formData));
    }
    setTimeout(() => {
      setSnackbarOpen(true);
    }, 300);

    // setFormData({
    //   milkman: null,
    //   milkLitres: "",
    //   milkPrice: "",
    //   selectedDate: null,
    // });
  };

  // Check if any of the required fields are empty
  const isFormIncomplete =
    !formData.milkman ||
    !formData.milkLitres ||
    !formData.milkPrice ||
    !formData.selectedDate;

  useEffect(() => {
    if (isEdit && editMilkError === null) {
      setSnackbarMessage("Delivery updated successfully.");
    } else if (!isEdit && addMilkError === null) {
      setSnackbarMessage("Delivery added successfully.");
    } else {
      setSnackbarMessage("Something went wrong. Please try again.");
    }
  }, [addMilkError, editMilkError, isEdit]);

  return (
    <div className={classes.container}>
      <ReusableSnackbar
        open={snackbarOpen}
        onClose={handleSnackbarClose}
        message={snackbarMessage}
        severity={
          addMilkError === null && editMilkError === null ? "success" : "error"
        }
      />

      <Typography
        component={motion.p}
        initial={animate.intitial}
        animate={animate.animate}
        transition={{ delay: 0.1, duration: 0.25 }}
        variant="h4"
        className={classes.title}
      >
        <span style={{ color: "#4A90E2" }}>Milk</span>
        <span style={{ color: "rgb(58 191 89)" }}>Trackr</span>
      </Typography>
      <br />
      <form onSubmit={handleSubmit} className={classes.form}>
        <motion.div
          initial={animate.intitial}
          animate={animate.animate}
          transition={{ delay: 0.15, duration: 0.25 }}
        >
          <Autocomplete
            className="customAutocomplete"
            options={["Coloni", "Gabar", "Baish", "Sabho", "Miya", "Kapil"]}
            value={formData.milkman}
            onChange={handleAutocompleteChange}
            // required
            renderInput={(params) => (
              <TextField
                {...params}
                label="Select Option"
                margin="normal"
                fullWidth
              />
            )}
          />
        </motion.div>
        <motion.div
          initial={animate.intitial}
          animate={animate.animate}
          transition={{ delay: 0.2, duration: 0.25 }}
        >
          <TextField
            autoComplete="off"
            label="Milk Purchased (Litres)"
            type="number"
            name="milkLitres"
            value={formData.milkLitres}
            onChange={handleChange}
            fullWidth
            margin="normal"
            inputProps={{ min: 0, step: "any" }}
            // required
          />
        </motion.div>
        <motion.div
          initial={animate.intitial}
          animate={animate.animate}
          transition={{ delay: 0.25, duration: 0.25 }}
        >
          <TextField
            autoComplete="off"
            label="Price (₹)"
            type="number"
            name="milkPrice"
            value={formData.milkPrice}
            onChange={handleChange}
            fullWidth
            margin="normal"
            inputProps={{ min: 0, step: "any" }}
            // required
          />
        </motion.div>
        {/* <br /> */}
        <br />

        <motion.div
          initial={animate.intitial}
          animate={animate.animate}
          transition={{ delay: 0.3, duration: 0.25 }}
        >
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
              label="Date"
              value={formData.selectedDate}
              onChange={handleDateChange}
              input={(props) => <TextField {...props} />}
              className={classes.date}
              // required
            />
          </LocalizationProvider>
        </motion.div>
        <br />
        <br />
        <motion.div
          initial={animate.intitial}
          animate={animate.animate}
          transition={{ delay: 0.35, duration: 0.25 }}
          style={{
            display: "flex",
            justifyContent: "flex-end",
            whiteSpace: "nowrap",
          }}
        >
          <Button
            component={motion.button}
            whileTap={{ scale: 0.7, transition: { duration: 0.3 } }}
            layout="position"
            whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
            type="submit"
            variant="contained"
            color="primary"
            onSubmit={handleSubmit}
            disabled={isFormIncomplete} // Disable the button if any required field is empty
          >
            {isEdit ? "Edit Purchase" : "Add Purchase"}
          </Button>
        </motion.div>
      </form>
    </div>
  );
};

export default Add;
