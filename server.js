const express = require ('express');
const app = express();
const cors = require('cors');
const mongoose = require('mongoose')
const authRoutes = require('./routes/authRoutes');
require('dotenv').config();

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api',authRoutes);
app.get('/', (req, res) => {
  res.send("API is running...");
});

mongoose.connect(process.env.DB_URL)
  .then(() => console.log("DB Connected successfully!"))
  .catch(err => console.error("DB Connection Error:", err));

app.listen(PORT,()=> {
    console.log(`Server started at port ${PORT}`);
})
