import { Response } from "express";
import prisma from "../utils/prisma";
import { AuthRequest } from "../middlewares/auth";

/**
 * Create a new merch project
 */

export const getProjectById = async (req, res) => {
  const { id } = req.params;

  const project = await prisma.project.findUnique({
    where: { id },
  });

  if (!project) {
    return res.status(404).json({ message: "Project not found" });
  }

  res.json(project);
};

export const createProject = async (req: AuthRequest, res: Response) => {
  const { name, merchType, domain, club } = req.body;

  const project = await prisma.project.create({
    data: {
      name,
      merchType,
      domain,
      club,
      canvasData: {},
      ownerId: req.user.id
    }
  });

  res.json(project);
};

/**
 * Get projects for logged-in user
 */
export const getMyProjects = async (req: AuthRequest, res: Response) => {
  const projects = await prisma.project.findMany({
    where: {
      ownerId: req.user.id
    },
    orderBy: { createdAt: "desc" }
  });

  res.json(projects);
};

/**
 * Update canvas JSON
 */
export const updateProjectCanvas = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { canvasData } = req.body;

  const project = await prisma.project.findUnique({ where: { id } });

  if (!project || project.ownerId !== req.user.id) {
    return res.status(403).json({ message: "Forbidden" });
  }

  const updated = await prisma.project.update({
    where: { id },
    data: { canvasData }
  });

  res.json(updated);
};
