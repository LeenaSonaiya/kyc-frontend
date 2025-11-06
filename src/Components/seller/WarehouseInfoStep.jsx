import { TextField, Box, Paper } from "@mui/material";

const WarehouseInfoStep = ({ formik }) => (
  <Paper sx={{ padding: 5 }}>
    <Box display="grid" gap={2}>
      <Box sx={{ display: "flex", width: "100%", gap: 10 }}>
        <TextField
          label="Warehouse Name"
          name="warehouseName"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur} 
          value={formik.values.warehouseName}
          error={
            formik.touched.warehouseName && Boolean(formik.errors.warehouseName)
          }
          helperText={
            formik.touched.warehouseName && formik.errors.warehouseName
          }
          fullWidth
        />
        <TextField
          label="Contact Person Name"
          name="contactPersonName"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur} 
          value={formik.values.contactPersonName}
          error={
            formik.touched.contactPersonName &&
            Boolean(formik.errors.contactPersonName)
          }
          helperText={
            formik.touched.contactPersonName && formik.errors.contactPersonName
          }
          fullWidth
        />
      </Box>

      <Box sx={{ display: "flex", width: "100%", gap: 10 }}>
        <TextField
          label="Contact Person Mobile"
          name="contactPersonMobile"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur} 
          value={formik.values.contactPersonMobile}
          error={
            formik.touched.contactPersonMobile &&
            Boolean(formik.errors.contactPersonMobile)
          }
          helperText={
            formik.touched.contactPersonMobile &&
            formik.errors.contactPersonMobile
          }
          fullWidth
        />
        <TextField
          label="Address"
          name="warehouseAddress"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur} 
          value={formik.values.warehouseAddress}
          error={
            formik.touched.warehouseAddress &&
            Boolean(formik.errors.warehouseAddress)
          }
          helperText={
            formik.touched.warehouseAddress && formik.errors.warehouseAddress
          }
          fullWidth
        />
      </Box>
      <Box sx={{ display: "flex", width: "100%", gap: 10 }}>
        <TextField
          label="Pincode"
          name="warehousePincode"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur} 
          value={formik.values.warehousePincode}
          error={
            formik.touched.warehousePincode &&
            Boolean(formik.errors.warehousePincode)
          }
          helperText={
            formik.touched.warehousePincode && formik.errors.warehousePincode
          }
          fullWidth
        />
        <TextField
          label="Country"
          name="warehouseCountry"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur} 
          value={formik.values.warehouseCountry}
          error={
            formik.touched.warehouseCountry &&
            Boolean(formik.errors.warehouseCountry)
          }
          helperText={
            formik.touched.warehouseCountry && formik.errors.warehouseCountry
          }
          fullWidth
        />
      </Box>
      <Box sx={{ display: "flex", width: "100%", gap: 10 }}>
        <TextField
          label="State"
          name="warehouseState"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur} 
          value={formik.values.warehouseState}
          error={
            formik.touched.warehouseState &&
            Boolean(formik.errors.warehouseState)
          }
          helperText={
            formik.touched.warehouseState && formik.errors.warehouseState
          }
          fullWidth
        />
        <TextField
          label="City"
          name="warehouseCity"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur} 
          value={formik.values.warehouseCity}
          error={
            formik.touched.warehouseCity && Boolean(formik.errors.warehouseCity)
          }
          helperText={
            formik.touched.warehouseCity && formik.errors.warehouseCity
          }
          fullWidth
        />
      </Box>
    </Box>
  </Paper>
);

export default WarehouseInfoStep;
