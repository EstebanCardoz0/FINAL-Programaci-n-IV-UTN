const ValidateError = require("../../errors/ValidateError");
const PlanetsService = require("../services/PlanetsService");
const planeSer = new PlanetsService();

exports.getAll = async (req, res, next) => {
  try {
    const listado = await planeSer.getAll();
    res.status(200).json(listado);
  } catch (error) {
    next(error);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const plane = await planeSer.getById(id);
    res.status(200).json(plane);
  } catch (error) {
    next(error);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { name, difficulty, mineralRate, foodRate, energyCost, risk } =
      req.body;
    if (
      !name ||
      !difficulty ||
      !mineralRate ||
      !foodRate ||
      !energyCost ||
      !risk
    ) {
      throw new ValidateError("No se recibieron todos los parámetros");
    }
    const plane = await planeSer.create(
      name,
      difficulty,
      mineralRate,
      foodRate,
      energyCost,
      risk,
    );
    res.status(201).json(plane);
  } catch (error) {
    next(error);
  }
};
