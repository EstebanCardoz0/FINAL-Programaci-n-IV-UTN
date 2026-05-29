class ValidateError extends Error{

  constructor(msg) {
    super(msg);
    this.name = "ValidateError";
    this.status=400
  }
}

module.exports= ValidateError