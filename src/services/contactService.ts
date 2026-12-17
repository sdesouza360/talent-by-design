import api from "./axios";

export type ContactFormFields = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
};

export const sendContactEmail = async (data: ContactFormFields) => {
  const response = await api.post("/contact", data);
  return response.data;
};

export type DemoAccessFields = {
  fullName: string;
  email: string;
  company: string;
  industry: string;
  companySize: string;
  initiative: string;
};

export const submitDemoAccessEmail = async (data: DemoAccessFields) => {
  const response = await api.post("/contact/demo-access", data);
  return response.data;
};
