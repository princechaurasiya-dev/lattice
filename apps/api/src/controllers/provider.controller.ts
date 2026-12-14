import { Request, Response, NextFunction } from "express";
import prisma from "../config/database.config";

export const createProvider = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user.id;
    const { commonProviderId, customName, customBaseUrl } = req.body;

    const commonProvider = await prisma.commonProvider.findUnique({
      where: { id: commonProviderId },
    });

    if (!commonProvider) {
      return res.status(404).json({
        success: false,
        message: "Common provider not found",
      });
    }

    const provider = await prisma.providerConnection.create({
      data: {
        userId,
        commonProviderId,
        customName,
        customBaseUrl,
      },
      include: {
        commonProvider: true,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Provider connected successfully",
      data: provider,
    });
  } catch (error) {
    return next(error);
  }
};
