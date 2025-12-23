import dotenv from "dotenv";
import jsonwebtoken from "jsonwebtoken";

dotenv.config({
  quiet: true,
});

class routeGuardHandler {
  // PROTECT USER API ENDPOINT;
  async productUserApiEndpoint(req, res, next) {
    const { authorization } = req.headers;
    if (authorization.length == 0 || authorization == null) {
      res.status(404).json({
        msg: "Invalid AccessToken Provided",
      });
    } else if (authorization.length != 0 || authorization != null) {
      const verifyToken = jsonwebtoken.verify(
        authorization,
        process.env.API_ACCESS_SECRET_KEY
      );
      if (verifyToken) {
        next();
      } else {
        res.status(404).json({
          msg: "Invalid AccessToken Provided",
        });
      }
    }
  }

  //  PROTECT ADMIN API ENDPOINT;
  async protectAdminApiEndpoint(req, res, next) {}
}

export default routeGuardHandler;
