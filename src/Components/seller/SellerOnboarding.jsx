import React, { useEffect, useState } from "react";
import {
  Box,
  Stepper,
  Step,
  StepLabel,
  Button,
  Typography,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "../../utils/api";
import jwt_decode from "jwt-decode";
import CreateAccountStep from "./CreateAccountStep";
import KycDetailsStep from "./KycDetailsStep";
import GstInfoStep from "./GstInfoStep";
import WarehouseInfoStep from "./WarehouseInfoStep";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const steps = ["Create Account", "KYC Details", "GST Info", "Warehouse Info"];
function getValidationSchema(step, isNewUser) {
  switch (step) {
    case 0:
      return Yup.object({
        userName: Yup.string().required("Full Name is required"),
        email: Yup.string()
          .email("Invalid email address")
          .required("Email is required"),
        password: isNewUser
          ? Yup.string()
              .min(6, "Password must be at least 6 characters")
              .required("Password is required")
          : Yup.string(),
        confirmPassword: isNewUser
          ? Yup.string()
              .oneOf([Yup.ref("password")], "Passwords must match")
              .required("Confirm Password is required")
          : Yup.string(),
        gender: Yup.string().required("Gender is required"),
      });

    case 1:
      return Yup.object({
        storeName: Yup.string().required("Store Name is required"),
        panCardNumber: Yup.string()
          .matches(/^[A-Z0-9]+$/, "value must be number")
          .required("PAN Number is required"),
        nameOnPanCard: Yup.string()
          .required("Name on PAN is required")
          .matches(/^[A-Za-z\s]+$/, "Name can only contain letters "),
        dateOfBirth: Yup.date()
          .typeError("Invalid date")
          .required("Date of Birth is required"),
        typeOfCompany: Yup.string().required("Type of Company is required"),
        businessType: Yup.string().required("Business Type is required"),
        panDocument: Yup.mixed().required("PAN Document is required"),
      });

    case 2:
      return Yup.object({
        gstNumber: Yup.string()
          .matches(/^[0-9A-Z]+$/, "GST Number must be alphanumeric")
          .required("GST Number is required"),
        tradeName: Yup.string().required("Trade Name is required"),
        gstType: Yup.string().required("GST Type is required"),
        gstDocument: Yup.mixed().required("GST Document is required"),
        gstAddress: Yup.string().required("GST Address is required"),
        gstPincode: Yup.string()
          .matches(/^[0-9]{6}$/, "Pincode must be 6 digits")
          .required("GST Pincode is required"),
        gstCountry: Yup.string().required("GST Country is required"),
        gstState: Yup.string().required("GST State is required"),
        gstCity: Yup.string().required("GST City is required"),
      });

    case 3:
      return Yup.object({
        warehouseName: Yup.string().required("Warehouse Name is required"),
        contactPersonName: Yup.string().required(
          "Contact Person Name is required"
        ),
        contactPersonMobile: Yup.string()
          .matches(/^[0-9]{10}$/, "Mobile number must be 10 digits")
          .required("Contact Person Mobile is required"),
        warehouseAddress: Yup.string().required(
          "Warehouse Address is required"
        ),
        warehousePincode: Yup.string()
          .matches(/^[0-9]{6}$/, "Pincode must be 6 digits")
          .required("Warehouse Pincode is required"),
        warehouseCountry: Yup.string().required(
          "Warehouse Country is required"
        ),
        warehouseState: Yup.string().required("Warehouse State is required"),
        warehouseCity: Yup.string().required("Warehouse City is required"),
      });

    default:
      return Yup.object();
  }
}

const SellerOnboarding = ({ userData = null }) => {
  console.log("🚀 ~ userData:", userData);
  const [activeStep, setActiveStep] = useState(0);
  console.log("🚀 ~ activeStep:", activeStep);
  const navigate = useNavigate();

  const isNewUser = !userData;

  const token = localStorage.getItem("token");
  let mode = "";
  if (token) {
    try {
      const user = token ? jwt_decode(token) : null;
      mode = user.role === "admin" ? "admin" : "user";
    } catch (err) {
      console.error("Error decoding token:", err);
    }
  }

  const formik = useFormik({
    initialValues: {
      userName: userData?.userName || "",
      email: userData?.email || "",
      gender: userData?.gender || "",
      password: "",
      confirmPassword: "",

      // KYC
      storeName: "",
      panCardNumber: "",
      nameOnPanCard: "",
      dateOfBirth: "",
      typeOfCompany: "",
      businessType: "",
      panDocument: null,
      // GST
      gstNumber: "",
      tradeName: "",
      gstType: "",
      gstDocument: null,
      gstAddress: "",
      gstPincode: "",
      gstCountry: "",
      gstState: "",
      gstCity: "",
      // Warehouse
      warehouseName: "",
      contactPersonName: "",
      contactPersonMobile: "",
      warehouseAddress: "",
      warehousePincode: "",
      warehouseCountry: "",
      warehouseState: "",
      warehouseCity: "",
    },
    validationSchema: getValidationSchema(activeStep, isNewUser),
    enableReinitialize: true,

    onSubmit: async (values) => {
      const formData = new FormData();
      Object.entries(values).forEach(([key, value]) => {
        if (value) formData.append(key, value);
      });

      try {
        if (mode === "user") {
          await axios.post("/kyc", formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });

          toast.success("Form submitted successfully!");
          navigate("/kyc/status");
        } else if (mode === "admin") {
          await axios.post("/admin/create-seller", formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });
          toast.success("Form submitted successfully!");

          navigate("/admin/sellers");
        }
      } catch (error) {
        console.error(error);
        toast.error(error);
      }
    },
  });

  const handleNext = async () => {
    console.log("test");
    const currentSchema = getValidationSchema(activeStep, isNewUser);
    console.log("🚀 ~ currentSchema:", currentSchema);
    try {
      await currentSchema.validate(formik.values, { abortEarly: false });

      if (activeStep === steps.length - 1) {
        formik.handleSubmit();
      } else {
        setActiveStep(activeStep + 1);
      }

      console.log("try");
    } catch (err) {
      const errors = {};
      err.inner.forEach((e) => {
        errors[e.path] = e.message;
      });
      console.log("catch", err);
      formik.setErrors(errors);
      formik.setTouched(
        Object.keys(errors).reduce((acc, key) => ({ ...acc, [key]: true }), {}),
        true
      );
    }
  };

  const handleBack = () => setActiveStep(activeStep - 1);

  console.log("formik", formik.errors);
  useEffect(() => {
    console.log("Formik errors updated:", formik.errors);
  }, [formik.errors]);
  return (
    <Box sx={{ width: "100%", p: 4 }}>
      <Typography variant="h5" gutterBottom>
        Seller Onboarding
      </Typography>

      <Stepper activeStep={activeStep} alternativeLabel>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Box sx={{ mt: 4 }}>
        {activeStep === 0 && (
          <CreateAccountStep formik={formik} userData={userData} />
        )}
        {activeStep === 1 && <KycDetailsStep formik={formik} />}
        {activeStep === 2 && <GstInfoStep formik={formik} />}
        {activeStep === 3 && <WarehouseInfoStep formik={formik} />}
      </Box>

      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 4 }}>
        <Button disabled={activeStep === 0} onClick={handleBack}>
          Back
        </Button>
        <Button variant="contained" onClick={handleNext}>
          {activeStep === steps.length - 1 ? "Submit" : "Next"}
        </Button>
      </Box>
    </Box>
  );
};

export default SellerOnboarding;
