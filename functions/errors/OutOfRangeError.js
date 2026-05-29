class OutOfRangeError extends Error {
  constructor(msg) {
    super(msg);
    this.name = "OutOfRangeError";
    this.status = 409;
  }
}

module.exports = OutOfRangeError;
