
function handleError(req, res) {
  return res.status(500).json({
    error: "An internal server error occurred.",
  });
}

function getErrorMessage(errMsg) {
  console.error(errMsg);

  return errMsg?.message || String(errMsg);
}

export default {
  handleError,
  getErrorMessage,
};
