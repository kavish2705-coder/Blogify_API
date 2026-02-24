const express = require("express");
const cors = require("cors");

const mainRouter = require("./routes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

/* Global Middleware */
app.use(cors());
app.use(express.json());

/* Master Router */
app.use("/api/v1", mainRouter);

/* Error Handler (always last) */
app.use(errorHandler);

/* Server Start */
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
