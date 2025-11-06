import { TextField, Box, Paper, FormHelperText } from "@mui/material";
import { useDropzone } from "react-dropzone";

const DropzoneField = ({ onFileUpload, file }) => {
  const { getRootProps, getInputProps } = useDropzone({
    accept: { "image/*": [], "application/pdf": [] },
    onDrop: (acceptedFiles) => onFileUpload(acceptedFiles[0]),
  });

  return (
    <Box
      {...getRootProps()}
      sx={{ border: "2px dashed gray", p: 2, textAlign: "center" }}
    >
      <input {...getInputProps()} />
      {file ? <p>{file.name}</p> : <p>Upload PAN Document (JPG, PNG, PDF)</p>}
    </Box>
  );
};

const KycDetailsStep = ({ formik }) => (
  <Paper sx={{ padding: 5 }}>
    <Box display="grid" gap={2}>
      <Box sx={{ display: "flex", width: "100%", gap: 10 }}>
        <TextField
          label="Store Name"
          name="storeName"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.storeName}
          error={formik.touched.storeName && Boolean(formik.errors.storeName)}
          helperText={formik.touched.storeName && formik.errors.storeName}
          fullWidth
        />
        <TextField
          label="PAN Card Number"
          name="panCardNumber"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.panCardNumber}
          error={
            formik.touched.panCardNumber && Boolean(formik.errors.panCardNumber)
          }
          helperText={
            formik.touched.panCardNumber && formik.errors.panCardNumber
          }
          fullWidth
        />
      </Box>
      <Box sx={{ display: "flex", width: "100%", gap: 10 }}>
        <TextField
          label="Name on PAN Card"
          name="nameOnPanCard"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.nameOnPanCard}
          error={
            formik.touched.nameOnPanCard && Boolean(formik.errors.nameOnPanCard)
          }
          helperText={
            formik.touched.nameOnPanCard && formik.errors.nameOnPanCard
          }
          fullWidth
        />
        <TextField
          type="date"
          label="Date of Birth"
          name="dateOfBirth"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.dateOfBirth}
          InputLabelProps={{ shrink: true }}
          error={
            formik.touched.dateOfBirth && Boolean(formik.errors.dateOfBirth)
          }
          helperText={formik.touched.dateOfBirth && formik.errors.dateOfBirth}
          fullWidth
        />
      </Box>
      <Box sx={{ display: "flex", width: "100%", gap: 10 }}>
        <TextField
          label="Type of Company"
          name="typeOfCompany"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.typeOfCompany}
          fullWidth
          error={
            formik.touched.typeOfCompany && Boolean(formik.errors.typeOfCompany)
          }
          helperText={
            formik.touched.typeOfCompany && formik.errors.typeOfCompany
          }
        />
        <TextField
          label="Business Type"
          name="businessType"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.businessType}
          fullWidth
          error={
            formik.touched.businessType && Boolean(formik.errors.businessType)
          }
          helperText={formik.touched.businessType && formik.errors.businessType}
        />
      </Box>

      <DropzoneField
        onFileUpload={(file) => formik.setFieldValue("panDocument", file)}
        file={formik.values.panDocument}
      />
      {formik.touched.panDocument && formik.errors.panDocument && (
        <FormHelperText sx={{ color: "red" }}>
          {formik.errors.panDocument}
        </FormHelperText>
      )}
    </Box>
  </Paper>
);

export default KycDetailsStep;
