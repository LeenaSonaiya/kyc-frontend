import { TextField, Box, Paper, FormHelperText } from "@mui/material";
import { useDropzone } from "react-dropzone";

const GstInfoStep = ({ formik }) => {
  const { getRootProps, getInputProps } = useDropzone({
    accept: { "image/*": [], "application/pdf": [] },
    onDrop: (acceptedFiles) =>
      formik.setFieldValue("gstDocument", acceptedFiles[0]),
  });

  return (
    <Paper sx={{ padding: 5 }}>
      <Box display="grid" gap={2}>
        <Box sx={{ display: "flex", width: "100%", gap: 10 }}>
          <TextField
            label="GST Number"
            name="gstNumber"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur} 
            value={formik.values.gstNumber}
            error={formik.touched.gstNumber && Boolean(formik.errors.gstNumber)}
            helperText={formik.touched.gstNumber && formik.errors.gstNumber}
            fullWidth
          />
          <TextField
            label="Trade Name"
            name="tradeName"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur} 
            value={formik.values.tradeName}
            error={formik.touched.tradeName && Boolean(formik.errors.tradeName)}
            helperText={formik.touched.tradeName && formik.errors.tradeName}
            fullWidth
          />
        </Box>
        <Box sx={{ display: "flex", width: "100%", gap: 10 }}>
          <TextField
            label="GST Type"
            name="gstType"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur} 
            value={formik.values.gstType}
            error={formik.touched.gstType && Boolean(formik.errors.gstType)}
            helperText={formik.touched.gstType && formik.errors.gstType}
            sx={{ width: "55%" }}
          />
          <Box
            {...getRootProps()}
            sx={{
              border: "2px dashed gray",
              p: 2,
              textAlign: "center",
              width: "50%",
              height: "20px",
            }}
          >
            <input {...getInputProps()} />
            {formik.values.gstDocument ? (
              <p>{formik.values.gstDocument.name}</p>
            ) : (
              <p>Upload GST Document</p>
            )}

             {formik.touched.gstDocument && formik.errors.gstDocument && (
          <FormHelperText sx={{ color: "red" }}>
            {formik.errors.gstDocument}
          </FormHelperText>
        )}
          </Box>
          
        </Box>
       
        <TextField
          label="Address"
          name="gstAddress"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur} 
          value={formik.values.gstAddress}
          error={formik.touched.gstAddress && Boolean(formik.errors.gstAddress)}
          helperText={formik.touched.gstAddress && formik.errors.gstAddress}
          fullWidth
        />
        <Box sx={{ display: "flex", width: "100%", gap: 10 }}>
          <TextField
            label="Pincode"
            name="gstPincode"
            onChange={formik.handleChange}

            onBlur={formik.handleBlur} 
            value={formik.values.gstPincode}
            error={
              formik.touched.gstPincode && Boolean(formik.errors.gstPincode)
            }
            helperText={formik.touched.gstPincode && formik.errors.gstPincode}
            fullWidth
          />
          <TextField
            label="Country"
            name="gstCountry"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur} 
            value={formik.values.gstCountry}
            error={
              formik.touched.gstCountry && Boolean(formik.errors.gstCountry)
            }
            helperText={formik.touched.gstCountry && formik.errors.gstCountry}
            fullWidth
          />
        </Box>

        <Box sx={{ display: "flex", width: "100%", gap: 10 }}>
          <TextField
            label="State"
            name="gstState"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur} 
            value={formik.values.gstState}
            error={formik.touched.gstState && Boolean(formik.errors.gstState)}
            helperText={formik.touched.gstState && formik.errors.gstState}
            fullWidth
          />
          <TextField
            label="City"
            name="gstCity"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur} 
            value={formik.values.gstCity}
            error={formik.touched.gstCity && Boolean(formik.errors.gstCity)}
            helperText={formik.touched.gstCity && formik.errors.gstCity}
            fullWidth
          />
        </Box>
      </Box>
    </Paper>
  );
};

export default GstInfoStep;
