export function errorHandler(err, req, res, next) {
  console.error(err.stack || err);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || "Something went wrong on the server.",
  });
}

export function notFound(req, res) {
  res.status(404).json({ success: false, error: "Route not found." });
}
