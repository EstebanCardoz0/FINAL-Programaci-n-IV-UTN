const ValidateError = require("../../errors/ValidateError");
const ColoniesService = require("../services/ColoniesService");
const coloSer = new ColoniesService();

exports.getAll = async (req, res, next) => {
  try {
    const listado = await coloSer.getAll();
    res.status(200).json(listado);
  } catch (error) {
    next(error);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const colo = await coloSer.getById(id);
    res.status(200).json(colo);
  } catch (error) {
    next(error);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { name, workers, technology } = req.body;
    if (!name || !workers || !technology) {
      throw new ValidateError("No se recibieron todos los parámetros");
    }
    const colo = await coloSer.create(name, workers, technology);
    res.status(201).json(colo);
  } catch (error) {
    next(error);
  }
};

exports.runExpedition = async (req, res, next) => {
  try {
    const { id, planetId } = req.params;
    if (!id || !planetId) {
      throw new ValidateError("No se recibieron todos los parametros");
    }
    const expe = await coloSer.runExpedition(id, planetId);
    res.status(201).json(expe);
  } catch (error) {
    next(error);
  }
};
