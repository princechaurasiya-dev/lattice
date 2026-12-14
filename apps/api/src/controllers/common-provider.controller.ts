import type { Request, Response, NextFunction } from "express";
import prisma from "../config/database.config";

export const getCommonProviders = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const providers = await prisma.commonProvider.findMany({
      orderBy: {
        name: "asc",
      },
    });

    return res.status(200).json({
      success: true,
      message: "Common providers fetched successfully",
      data: providers,
    });
  } catch (error) {
    return next(error);
  }
};
