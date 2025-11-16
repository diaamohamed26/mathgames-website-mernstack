// middleware/logRequest.js
export const logRequest = (req, res, next) => {
  console.log("------ Incoming Request ------");
  console.log("URL:", req.originalUrl);
  console.log("Method:", req.method);
  console.log("Headers:", req.headers.authorization ? "[Bearer token present]" : "[No token]");
  console.log("Body:", req.body);
  next();
};
