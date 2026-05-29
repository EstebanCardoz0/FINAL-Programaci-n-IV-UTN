class ResourceNotFoundError extends Error {
  constructor(msg) {
    super(msg);
    this.name = "ResourceNotFoundError";
    this.status = 404;
  }
}

module.exports = ResourceNotFoundError;
