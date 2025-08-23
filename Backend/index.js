import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import storeRoute from "./route/store.route.js";

const app = express();
app.use(cors());

dotenv.config();
const PORT = process.env.PORT || 4000;

// Connect to mongodb server
try {
  mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
  console.log("Connected to mongoDB");
} catch (error) {
  console.log("Error:", error);
}

app.get('/', (req, res) => {
  res.send('contious backend')
})

// defining routes
app.use("/store", storeRoute);

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`)
})
