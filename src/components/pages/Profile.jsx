import React from 'react';
import { makeStyles } from '@mui/styles';
import { Typography, Button, TextField } from '@mui/material';

const useStyles = makeStyles({
  container: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
  },
  title: {
    fontSize: '2rem',
    fontWeight: 'bold',
    marginBottom: '2rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    width: '300px',
  },
  input: {
    fontSize: '1.2rem',
  },
  button: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
  },
});

const Accounts = () => {
  const classes = useStyles();

  return (
    <div className={classes.container}>
      <Typography variant="h4" className={classes.title}>
        Accounts & Settings
      </Typography>
      <br />
      <form className={classes.form}>
        <TextField
          label="Name"
          variant="outlined"
          className={classes.input}
        />
        <TextField
          label="Email"
          variant="outlined"
          className={classes.input}
        />
        <TextField
          label="Password"
          variant="outlined"
          type="password"
          className={classes.input}
        />
        <Button variant="contained" color="primary" className={classes.button}>
          Save Changes
        </Button>
      </form>
    </div>
  );
};

export default Accounts;
