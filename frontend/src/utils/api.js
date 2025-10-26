import axios from 'axios';

// Get the API URL from the environment variable
const API_URL = process.env.REACT_APP_API_URL;

const API = axios.create({ baseURL: API_URL });

export const getActivePrompts = () => API.get('/prompts/active');

// We modify postSubmission to handle FormData
export const postSubmission = (formData) => {
  // We must set the content-type to 'multipart/form-data'
  // so the backend (multer) can understand it
  return API.post('/submissions', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

export const getLeaderboard = () => API.get('/submissions/leaderboard');

export const getStats = () => API.get('/submissions/stats');