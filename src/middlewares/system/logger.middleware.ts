import colors from "colors";
import type { Request, Response, NextFunction } from "express";

const logger = (req: Request, res: Response, next: NextFunction) => {
  const methodColors: { [key: string]: any } = {
    GET: "green",
    POST: "blue",
    PUT: "yellow",
    DELETE: "red",
  };

  const color = methodColors[req.method] || "white";
  console.log(`logger: ${req.method} ${req.protocol}://${req.get("host")}${req.originalUrl}`[color]);
  next();
};

export default logger;
