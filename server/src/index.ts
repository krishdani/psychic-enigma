import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { connectDatabase } from "./lib/db";
import { apiKeyMiddleware } from "./lib/apiKeyMiddleware";
// Route imports
import dashboardRoutes from "./routes/dashboardRoutes";
import productRoutes from "./routes/productRoutes";
import userRoutes from "./routes/userRoutes";
import expenseRoutes from "./routes/expenseRoutes";
import authRoutes from "./routes/authRoutes";
// configurations
dotenv.config();
// Create an instance of an Express application
const app = express();

// Middleware to parse incoming JSON request bodies
app.use(express.json());

// Add security headers to responses using Helmet
app.use(helmet());

// Configure Helmet to set Cross-Origin Resource Policy header
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" }));

// Log HTTP requests with Morgan in 'common' format
app.use(morgan("common"));

// Parse incoming JSON request bodies
app.use(bodyParser.json());

// Parse URL-encoded request bodies (typically from HTML forms)
app.use(bodyParser.urlencoded({ extended: false }));

// Enable Cross-Origin Resource Sharing (CORS) to allow requests from different origins
app.use(cors());

// Health check (no API key required)
app.get("/health", (req, res) => {
  res.json({ status: "ok", database: "connected" });
});

// Public routes (no API key required)
app.use("/auth", authRoutes);

// Protected routes (require X-API-Key header when API_KEY is set)
app.use(apiKeyMiddleware);
app.use("/dashboard", dashboardRoutes);
app.use("/products", productRoutes);
app.use("/users", userRoutes);
app.use("/expenses", expenseRoutes);

// server - connect to PostgreSQL then start
const port = Number(process.env.PORT) || 8003;
connectDatabase().then(() => {
  app.listen(port, "0.0.0.0", () => {
    console.log(`Server is running on port ${port}`);
    if (process.env.API_KEY) {
      console.log("API Key auth enabled. Use header: X-API-Key");
    }
  });
});
