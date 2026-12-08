import jwt from "jsonwebtoken";
import User from "./../models/user.js";

export const reqAuth = async (req, res, next) => {
  console.log(req, "req here");
  const header = req.headers.authentication;
  console.log("headerhere", header);
  const token = header?.startsWith("Bearer ") ? header.slice(7) : null;
  console.log("here is the token", token);
  if (!token) {
    console.log("send the correct token");
    res.status(401).json({
      message: "send token please",
    });
  }
  const decodedToken = jwt.verify(token, process.env.JWT_SECRET, {
    algorithms: ["HS256"],
  });

  if (typeof decodedToken !== "object" || !decodedToken.sub) {
    res.status(401).json({
      message: "invalid token or the details",
    });
  }

  const user = await User.findById(decodedToken.sub);
  if (!user) {
    console.log("user no longer available");
    return res.status(401).json({
      message: "user no longer available in the records",
    });
  }
  req.user=user;
  next();
};
export const reqRole=(role)=>{
return (req, res, next) => {
  if(req.user.role!==role){
    return res.status(403).json({
      message:"access denied"
    })
  }
  next();
};
}