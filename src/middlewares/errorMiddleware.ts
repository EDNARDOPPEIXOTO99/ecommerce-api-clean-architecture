import {
  Request,
  Response,
  NextFunction
} from "express";

export function errorMiddleware(
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
) {

  if (error.name === "ZodError") {

    return res.status(400).json({
      error: error.errors
    });
  }

  return res.status(400).json({
    message: error.message
  });
}