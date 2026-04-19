import * as Yup from "yup";

export const contactSchema = Yup.object().shape({
  fullname: Yup.string().required("Full name is required"),

  photo: Yup.string()
    .url("Photo must be a valid URL")
    .nullable(),

  mobile: Yup.string()
    .matches(/^09\d{9}$/, "Mobile must be valid")
    .required("Mobile is required"),

  email: Yup.string()
    .email("Email is not valid")
    .nullable(),

  job: Yup.string()
    .nullable(),

  group: Yup.string().required("Please select a group"),
});
