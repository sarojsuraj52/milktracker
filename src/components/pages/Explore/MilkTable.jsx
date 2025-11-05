import React, { useEffect, useState } from "react";
import { makeStyles } from "@mui/styles";
import {
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Table,
  TablePagination,
  Checkbox,
  Button,
  Typography,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { Box } from "@mui/system";
import { useNavigate } from "react-router-dom";
import { deleteMilk, getMilk } from "../../../redux/milk";
import { useDispatch, useSelector } from "react-redux";
import { parseISO } from "date-fns";
import convertDate from "./convertDate";
import CircularProgress from "@mui/material/CircularProgress";
import ConfirmBox from "./ConfirmBox";
import { motion, AnimatePresence } from "framer-motion";
import { useMediaQuery } from "@mui/material";
import ReusableSnackbar from "../../ResuableSnackbar";

const useStyles = makeStyles((theme) => ({
  tableRow: {
    "&:last-child td": {
      borderBottom: "none",
    },
  },
  tableContainer: {
    boxShadow:
      "rgba(0, 0, 0, 0.2) 0px 0px 0px 0px, rgba(0, 0, 0, 0.14) 0px 0px 5px 0px, rgba(0, 0, 0, 0.12) 0px 4px 20px 0px !important",
    borderRadius: "8px",
    padding: "1rem",
    overflow: "hidden",
  },
  logo: {
    fontWeight: "500 !important",
    textShadow: "2px 2px 4px rgba(0, 0, 0, 0.2) !important",
  },
  total: {
    fontSize: "1.1rem !important",
    marginLeft: "1rem !important",
    padding: "0.5rem !important",
    marginRight: "4rem !important",
  },
}));

const MilkTable = React.memo(({ onDelete, totalMilk, totalPrice, loading }) => {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [selectedRows, setSelectedRows] = useState([]);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [deleteId, setDeleteId] = React.useState(null);
  const [page, setPage] = useState(0);
  const classes = useStyles();
  const isSmallScreen = useMediaQuery("(max-width: 600px)");
  const deleteError = useSelector((state) => state.deleteMilk?.error);
  const deletedId = useSelector((state) => state.deleteMilk?.data);
  const milkData = useSelector((state) => state.getMilk?.data);
  const data = milkData || [];

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleRowSelection = (event, rowId) => {
    const selectedIndex = selectedRows.indexOf(rowId);
    let newSelectedRows = [];

    if (selectedIndex === -1) {
      newSelectedRows = [...selectedRows, rowId];
    } else {
      newSelectedRows = selectedRows.filter((id) => id !== rowId);
    }

    setSelectedRows(newSelectedRows);
  };

  const handleSelectAllRows = (event) => {
    if (event.target.checked) {
      const allRowIds = data.map(([rowId]) => rowId);
      setSelectedRows(allRowIds);
    } else {
      setSelectedRows([]);
    }
  };

  const handleEdit = (id, d) => {
    const data = { ...d };
    const { selectedDate } = data;
    const date = parseISO(selectedDate);
    data.selectedDate = date;
    const isEdit = true;
    navigate("/add", { state: { id, data, isEdit } });
  };

  const handleDelete = (id) => {
    setConfirmOpen(true); // Open the ConfirmBox
    setDeleteId(id);
  };

  const handleConfirm = (confirmed) => {
    if (confirmed) {
      // Perform the delete action
      if (selectedRows.length > 0) {
        selectedRows.forEach((rowId) => {
          dispatch(deleteMilk(rowId));
        });

        // Clear the selected rows
        setSelectedRows([]);
      } else {
        dispatch(deleteMilk(deleteId));
      }
      setSnackbarOpen(true);
    }
  };

  useEffect(() => {
    dispatch(getMilk());
  }, [deletedId]);

  const handleConfirmClose = () => {
    setConfirmOpen(false);
  };

  const isAllRowsSelected =
    selectedRows.length === data.length && data.length !== 0;

  return (
    <motion.div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        margin: "4rem 0",
      }}
    >
      <ReusableSnackbar
        open={snackbarOpen}
        onClose={handleSnackbarClose}
        message={
          deleteError
            ? "Something went wrong. Please try again"
            : "Delivery Entry Deleted"
        }
        severity={deleteError ? "error" : "success"}
        autoHideDuration={2500} // Optional: customize the auto-hide duration
      />

      <ConfirmBox
        open={confirmOpen}
        onClose={handleConfirmClose}
        onConfirm={handleConfirm}
        requirePassword={selectedRows.length > 1 ? true : false}
      />

      <motion.span
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ delay: 0.2, duration: 0.35 }}
        layout="position"
        style={{ width: "95%", maxWidth: "900px" }}
      >
        {
          // Render table when data is loaded
          <TableContainer component={Paper} className={classes.tableContainer}>
            <Typography variant="h4" className={classes.logo}>
              <span style={{ color: "#4A90E2" }}>Milk</span>
              <span style={{ color: "rgb(58 191 89)" }}>Trackr</span>
            </Typography>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>
                    <Checkbox
                      checked={isAllRowsSelected}
                      indeterminate={
                        selectedRows.length > 0 && !isAllRowsSelected
                      }
                      onChange={handleSelectAllRows}
                      sx={{
                        "&:active": {
                          transform: "scale(0.55)",
                          transition: "all 1s",
                        },
                        "&:hover": {
                          transition: "transform 0.2s",
                        },
                        "&:hover:active": {
                          transform: "scale(0.2)",
                        },
                      }}
                    />
                  </TableCell>
                  <TableCell
                    style={{ fontWeight: "bold", whiteSpace: "nowrap" }}
                  >
                    Milk (Litres)
                  </TableCell>
                  <TableCell
                    style={{ fontWeight: "bold", whiteSpace: "nowrap" }}
                  >
                    Milk Price (₹)
                  </TableCell>
                  <TableCell
                    style={{ fontWeight: "bold", whiteSpace: "nowrap" }}
                  >
                    Milkman
                  </TableCell>
                  <TableCell
                    style={{ fontWeight: "bold", whiteSpace: "nowrap" }}
                  >
                    Selected Date
                  </TableCell>
                  <TableCell
                    style={{ fontWeight: "bold", whiteSpace: "nowrap" }}
                  >
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} align="center">
                      <Typography variant="body1">No Data Found</Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  (rowsPerPage > 0
                    ? data.slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                    : data
                  ).map(([rowId, rowData], index) => (
                    <TableRow key={rowId} className={classes.tableRow}>
                      <TableCell
                        component={motion.td}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ delay: index * 0.1 }}
                        layout="position"
                      >
                        <Checkbox
                          checked={selectedRows.includes(rowId)}
                          onChange={(event) => handleRowSelection(event, rowId)}
                          sx={{
                            "&:active": {
                              transform: "scale(0.55)",
                              transition: "all 1s",
                            },
                            "&:hover": {
                              transition: "transform 0.2s",
                            },
                            "&:hover:active": {
                              transform: "scale(0.2)",
                            },
                          }}
                        />
                      </TableCell>
                      <TableCell
                        component={motion.td}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ delay: index * 0.1 }}
                        layout="position"
                        style={{ whiteSpace: "nowrap" }}
                      >
                        {rowData.milkLitres}
                      </TableCell>
                      <TableCell
                        component={motion.td}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ delay: index * 0.1 }}
                        layout="position"
                        style={{ whiteSpace: "nowrap" }}
                      >
                        {rowData.milkPrice}
                      </TableCell>
                      <TableCell
                        component={motion.td}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ delay: index * 0.1 }}
                        layout="position"
                        style={{ whiteSpace: "nowrap" }}
                      >
                        {rowData.milkman}
                      </TableCell>
                      <TableCell
                        component={motion.td}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ delay: index * 0.1 }}
                        layout="position"
                        style={{ whiteSpace: "nowrap" }}
                      >
                        {convertDate(rowData.selectedDate)}
                        {/* {rowData.selectedDate} */}
                      </TableCell>
                      <TableCell
                        component={motion.td}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ delay: index * 0.1 }}
                        layout="position"
                      >
                        <Box style={{ display: "flex" }}>
                          <Button
                            component={motion.div}
                            whileTap={{
                              scale: 0.7,
                              transition: { duration: 0.3 },
                            }}
                            whileHover={{
                              scale: 1.1,
                              transition: { duration: 0.2 },
                            }}
                            variant="outlined"
                            color="primary"
                            startIcon={<EditIcon />}
                            size="medium"
                            style={{ marginRight: "1rem" }}
                            onClick={() => handleEdit(rowId, rowData)}
                          >
                            Edit
                          </Button>
                          <Button
                            component={motion.div}
                            whileTap={{
                              scale: 0.7,
                              transition: { duration: 0.3 },
                            }}
                            whileHover={{
                              scale: 1.1,
                              transition: { duration: 0.2 },
                            }}
                            variant="outlined"
                            color="error"
                            startIcon={<DeleteIcon />}
                            size="medium"
                            onClick={() => handleDelete(rowId)}
                          >
                            Delete
                          </Button>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
            <Box
              style={{
                display: "flex",
                whiteSpace: "nowrap",
                flexDirection: isSmallScreen ? "column" : "row",
              }}
            >
              <Typography
                component={motion.span}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1, duration: 0.8, type: "spring" }}
                variant="h6"
                className={classes.total}
              >
                Total Milk ={" "}
                <span
                  style={{
                    color: "#2196f3",
                    fontSize: "1.3rem",
                    fontWeight: "bold",
                  }}
                >{`${totalMilk} (litres)`}</span>
              </Typography>
              <Typography
                variant="h6"
                component={motion.span}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.25, duration: 0.8, type: "spring" }}
                className={classes.total}
              >
                Total Price ={" "}
                <span
                  style={{
                    color: "#00C957",
                    fontSize: "1.3rem",
                    fontWeight: "bold",
                  }}
                >{`₹ ${totalPrice} `}</span>
              </Typography>
            </Box>
          </TableContainer>
        }
        <br />
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={data.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </motion.span>
    </motion.div>
  );
});

export default MilkTable;
