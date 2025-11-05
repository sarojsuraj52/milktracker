import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";

const ConfirmBox = ({ open, onClose, onConfirm, requirePassword }) => {
  const [password, setPassword] = useState("");

  const handleCancel = () => {
    onClose();
    onConfirm(false); // Pass `false` to indicate cancellation
  };

  const handleConfirm = () => {
    onClose();
    if (requirePassword) {
      if (password === "apple@123") {
        onConfirm(true);
      } else {
        alert("Incorrect password. Please try again.");
        onConfirm(false);
      }
    } else {
      onConfirm(true);
    }
    setPassword('')
  };

  return (
    <Dialog open={open} onClose={onClose}>
      {/* <DialogTitle>Confirm Action</DialogTitle> */}
      <br />
      {!requirePassword && (
        <DialogContent style={{ fontFamily: "math" }}>
          Are you sure you want to Delete?
        </DialogContent>
      )}
      {requirePassword && (
        <TextField
          autoFocus
          variant="standard"
          style={{ margin: "0 1rem", marginBottom: "0.5rem" }}
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      )}
      <DialogActions>
        <Button onClick={handleCancel}>Cancel</Button>
        <Button onClick={handleConfirm} autoFocus color="error">
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmBox;
