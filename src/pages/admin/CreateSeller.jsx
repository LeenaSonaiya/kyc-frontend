import { Box } from "@mui/material";
import NavbarDetails from "../../Components/NavbarDetails";
import SellerOnboarding from "../../Components/seller/SellerOnboarding";

export const CreateSeller = () => {
  return (
     <Box sx={{ p: 4 }}>
     <NavbarDetails/>
      <h1>Create Seller</h1>
      <SellerOnboarding userData={null} />
     </Box>
  );
};
