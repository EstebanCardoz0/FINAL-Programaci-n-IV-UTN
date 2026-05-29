const express = require("express");
const morgan = require("morgan");
const { saveLog } = require("./src/utils");

const ValidateError = require("./errors/ValidateError");
const ResourceNotFoundError = require("./errors/ResourceNotFoundError");
const OutOfRangeError = require("./errors/OutOfRangeError");

const routes = require("./src/routes/indexRoutes");

const app = express();
const port = 3000;

const loggerMiddleware = async (req, res, next) => {
  await saveLog(`${req.method} ${req.url}`);
  next();
};
app.use(loggerMiddleware);

app.use(morgan("dev"));
app.use(express.json());

app.use("/api", routes);

const errorHandler = async (err, req, res, next) => {
  await saveLog(err);
  if (err instanceof ValidateError) {
    res.status(400).json(err);
  } else if (err instanceof ResourceNotFoundError) {
    res.status(404).json(err);
  } else if (err instanceof OutOfRangeError) {
    res.status(409).json(err);
  } else {
    res.status(500).json({ error: "error del server" });
  }
};
app.use(errorHandler);

app.listen(port, () => console.log(`Escuchando en el puerto: ${port}`));
