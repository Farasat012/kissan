import axios from "axios";

const baseUrl = import.meta.env.VITE_API_URL;
if (!baseUrl) throw new Error("VITE_API_URL is not defined! Add it to your .env file.");

const handleError = (error) => error.response?.data || { message: error.message };

export const get = async (endpoint, params) => {
  try {
    const res = await axios.get(`${baseUrl}/${endpoint}`, { params });
    return res.data;
  } catch (error) {
    throw handleError(error);
  }
};

export const post = async (endpoint, body, config = {}) => {
  try {
    const res = await axios.post(
      `${baseUrl}/${endpoint}`,
      body,
      { headers: { "Content-Type": "application/json", ...(config.headers || {}) }, ...config }
    );
    return res.data;
  } catch (error) {
    throw handleError(error);
  }
};

export const put = async (endpoint, body, config = {}) => {
  try {
    const res = await axios.put(`${baseUrl}/${endpoint}`, body, config);
    return res.data;
  } catch (error) {
    throw handleError(error);
  }
};

export const del = async (endpoint, config = {}) => {
  try {
    const res = await axios.delete(`${baseUrl}/${endpoint}`, config);
    return res.data;
  } catch (error) {
    throw handleError(error);
  }
};
