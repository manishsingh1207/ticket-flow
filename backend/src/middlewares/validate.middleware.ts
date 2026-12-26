import type {
  Request,
  Response,
  NextFunction,
} from "express";

import { z } from "zod";

export const validate = (
  schema: z.ZodType,
  source: "body" | "query" = "body"
) => {
  return (
    req: Request,
    res: Response,
    next: NextFunction
  ): void => {
    try {
      const validatedData = schema.parse(req[source]);

      if (source === "body") {
        req.body = validatedData;
      } else {
        res.locals.validatedQuery = validatedData;
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};