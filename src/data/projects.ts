import { config } from "./config";
import type { Project } from "../types";
export const projects = config.projects;
export const publishedProjects = projects.filter(
  (project): project is Project => project.published,
);
