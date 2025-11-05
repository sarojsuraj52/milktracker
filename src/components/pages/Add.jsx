import React, { useEffect, useState } from "react";
import { makeStyles } from "@mui/styles";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { Box } from "@mui/material";
import { Autocomplete, Typography } from "@mui/material";
import { postMilk } from "../../redux/milk";
import { useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { editMilk } from "../../redux/milk";

const useStyles = makeStyles((theme) => ({
  title: {
    textAlign: "center",
  },
  container: {
    display: "flex",
    justifyContent: "center",
    alignContent: "center",
    flexDirection: "column",
    height: "80vh",
  },
  form: {
    width: "80%",
    margin: "1rem auto",
    "@media (min-width: 800px)": {
      maxWidth: "400px",
    },
  },
  formControl: {
    width: "100%",
  },
  date: {
    width: "100%",
  },
}));

const Add = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const [isEdit, setIsEdit] = useState(!!location?.state || false);
  const classes = useStyles();
  const [formData, setFormData] = useState(
    location?.state?.data || {
      milkman: null,
      milkLitres: "",
      milkPrice: "",
      selectedDate: null,
    }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "milkLitres" || name === "milkPrice") {
      setFormData((prevState) => ({
        ...prevState,
        [name]: parseInt(value, 10),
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
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEdit) {
      const id = location?.state?.id;
      dispatch(editMilk({ id, data: formData }));
    } else {
      dispatch(postMilk(formData));
    }
    // setFormData({
    //   milkman: null,
    //   milkLitres: "",
    //   milkPrice: "",
    //   selectedDate: null,
    // });
    // Handle form submission here
    // You can access the form values: formData.milkman, formData.milkLitres, formData.milkPrice, formData.selectedDate
  };

  return (
    <Box className={classes.container}>
      <Typography component="h1" variant="h4" className={classes.title}>
        MilkTrackr
      </Typography>
      <br />
      <form onSubmit={handleSubmit} className={classes.form}>
        <Autocomplete
          options={["Coloni", "Gabar", "Baish", "Sabho", "Miya", "Kapil"]}
          value={formData.milkman}
          onChange={handleAutocompleteChange}
          required
          renderInput={(params) => (
            <TextField
              {...params}
              label="Select Option"
              margin="normal"
              fullWidth
            />
          )}
        />

        <TextField
        autoComplete="off"
        label="Milk Purchased (Litres)"
        type="number"
        required
          name='milkLitres'
          value={formData.milkLitres}
          onChange={handleChange}
          fullWidth
          margin="normal"
          inputProps={{ min: 0 }}
        />

        <TextField
          autoComplete="off"
          label="Price (₹)"
          type="number"
          required
          name="milkPrice"
          value={formData.milkPrice}
          onChange={handleChange}
          fullWidth
          margin="normal"
          inputProps={{ min: 0 }}
        />
        <br />
        <br />

        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <DatePicker
            label="Date"
            value={formData.selectedDate}
            onChange={handleDateChange}
            input={(props) => <TextField {...props} />}
            className={classes.date}
          />
        </LocalizationProvider>
        <br />
        <br />
        <Box style={{ display: "flex", justifyContent: "flex-end" }}>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            className={classes.submitButton}
            onSubmit={handleSubmit}
          >
            {!!location.state ? "Edit Purchase" : "Add Purchase"}
          </Button>
        </Box>
      </form>
    </Box>
  );
};

export default Add;
