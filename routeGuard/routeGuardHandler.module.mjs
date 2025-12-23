import dotenv from "dotenv";
import jsonwebtoken from "jsonwebtoken";
import userModel from "../dbModels/user.model.mjs";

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
  async protectAdminApiEndpoint(req, res, next) {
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
        try {
          const query = userModel.findOne({
            _id: verifyToken.userId,
          });
          if (query.isAdmin === true) {
            next();
          } else if (query.isAdmin === false) {
            res.status(403).json({
              msg: "Access denied",
            });
          }
        } catch (err) {
          console.log(err);
          res.status(502).json({
            msg: "Something went wrong",
          });
        }
      } else {
        res.status(404).json({
          msg: "Invalid AccessToken Provided",
        });
      }
    }
  }
}

export default routeGuardHandler;
