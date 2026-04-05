import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import rapatRoute from "./route/rapatRoute.js";
import usulanRoute from "./route/usulanRoute.js";
import authRoute from "./route/authRoute.js";
import statsRoute from "./route/statsRoute.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Login Website Siwanjak');
});

app.use(rapatRoute);
app.use(usulanRoute);
app.use(authRoute);
app.use(statsRoute);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});