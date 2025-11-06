import React, { useEffect, useState } from "react";
import axios from "../../utils/api";
import { Link } from "react-router-dom";
import {
  Container,
  Typography,
  Button,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Paper,
  Switch,
  Chip,
  IconButton,
  Box,
  Pagination,
  Menu,
  MenuItem,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import NavbarDetails from "../../Components/NavbarDetails";
import { toast } from "react-toastify";

const getStatusChip = (status) => {
  let color, label;
  switch (status) {
    case "Approved":
      color = "success";
      label = "Approved";
      break;
    case "Pending":
      color = "error";
      label = "Pending";
      break;
    case "Rejected":
      color = "error";
      label = "Rejected";
      break;
    default:
      color = "default";
      label = status;
  }
  return (
    <Chip
      label={label}
      color={color}
      size="small"
      sx={{
        backgroundColor: status === "Pending" || status === "Rejected" ? "#FEECEB" : "#EDF7ED",
        color: status === "Pending" || status === "Rejected" ? "#030303ff" : "#2E7D32",
        fontWeight: 600,
      }}
    />
  );
};

function Seller() {
  const [sellers, setSellers] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuRowId, setMenuRowId] = useState(null);

  const handleMenuOpen = (event, id) => {
    setAnchorEl(event.currentTarget);
    setMenuRowId(id);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };
  const fetchSellers = async () => {
    try {
      const res = await axios.get("/admin/sellers");
      setSellers(res?.data?.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSellers();
  }, []);

  const handleStatusUpdate = async (status, id) => {
    try {
      await axios.patch(`/admin/kyc/${id}/status`, { status });
      toast.success("Status updated");
      fetchSellers();
    } catch (err) {
      console.error(err);
      toast.error("Failed to update status");
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <NavbarDetails />

        <Typography variant="h4" component="h1" gutterBottom>
          Seller List
        </Typography>
        <Button
          variant="contained"
          component={Link}
          to="/admin/create-seller"
          sx={{ textTransform: "none" }}
        >
          Add New Seller
        </Button>
      </Box>

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ border: "1px solid #e0e0e0", borderRadius: "8px" }}
      >
        <Table sx={{ minWidth: 650 }} aria-label="seller list table">
          <TableHead sx={{ backgroundColor: "#fafafa" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>Name</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Contact Details</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Date</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Live</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {sellers.map((seller) => (
              <TableRow
                key={seller.id}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  <Box>
                    <Typography
                      variant="subtitle1"
                      component="div"
                      sx={{ fontWeight: 600 }}
                    >
                      {seller.userName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {seller.businessId}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box>
                    <Typography variant="body2">{seller.email}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {seller.phone}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>Created: {seller.dateOfBirth}</TableCell>
                <TableCell>{getStatusChip(seller.status)}</TableCell>
                <TableCell>
                  <Switch
                    checked={seller.isLive}
                    inputProps={{ "aria-label": "Live status switch" }}
                    color="success"
                  />
                </TableCell>
                <TableCell>
                  <IconButton onClick={(e) => handleMenuOpen(e, seller.id)}>
                    <MoreVertIcon />
                  </IconButton>

                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl) && menuRowId === seller.id}
                    onClose={handleMenuClose}
                    anchorOrigin={{
                      vertical: "bottom",
                      horizontal: "left",
                    }}
                    transformOrigin={{
                      vertical: "top",
                      horizontal: "left",
                    }}
                  >
                    <MenuItem
                      onClick={() => handleStatusUpdate("Approved", seller.id)}
                    >
                      Approve
                    </MenuItem>
                    <MenuItem
                      onClick={() => handleStatusUpdate("Rejected", seller.id)}
                    >
                      Reject
                    </MenuItem>
                  </Menu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}

export default Seller;
