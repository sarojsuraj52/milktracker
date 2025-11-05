import React from 'react';
import { makeStyles } from '@mui/styles';
import { Typography, Button } from '@mui/material';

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
  subtitle: {
    fontSize: '1.5rem',
    marginBottom: '2rem',
    textAlign: 'center',
  },
  button: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
  },
});

const Home = () => {
  const classes = useStyles();

  return (
    <div className={classes.container}>
      <Typography variant="h2" className={classes.title}>
        MilkTrackr
      </Typography>
      <br />
      <Typography variant="h5" className={classes.subtitle}>
        Welcome to MilkTrackr Raja!, your personal milk delivery tracker!
      </Typography>
      <br />
      <Button variant="contained" color="primary" className={classes.button}>
        Get Started
      </Button>
    </div>
  );
};

export default Home;
