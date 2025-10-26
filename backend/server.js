require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const promptsRoute = require('./routes/prompts');
const submissionsRoute = require('./routes/submissions');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error(err));

app.use('/api/prompts', promptsRoute);
app.use('/api/submissions', submissionsRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
