const CompetitionsService = require("../services/CompetitionsService");
const compeSer = new CompetitionsService();

exports.create = async (req, res, next) => {
  try {
    const { colonyA, colonyB } = req.body;
    if (!colonyA || !colonyB) {
      throw new ValidateError("No se recibieron todos los parámetros");
    }

    const compe = await compeSer.create(colonyA, colonyB);

    res.status(201).json(compe);
  } catch (error) {
    next(error);
  }
};
