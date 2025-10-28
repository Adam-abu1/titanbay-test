import express from "express";
import fundsRouter from "./routes/funds";
import investorsRouter from "./routes/investors";
import investmentsRouter from "./routes/investments";
import analyticsRouter from "./routes/analytics";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());

// Mount route groups
app.use("/funds", fundsRouter);
app.use("/investors", investorsRouter);
app.use("/funds/:fund_id/investments", investmentsRouter);
app.use("/funds/:fund_id/analytics", analyticsRouter);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
