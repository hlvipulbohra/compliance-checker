import express from "express";
import complianceRoute from "./routes/complianceRoute";

const app = express();
app.use(express.json());

app.use("/api/compliance", complianceRoute);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
