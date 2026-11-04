
import Project from "../models/project.model.js";

const create = async (req, res) => {
  try {
    const project = new Project(req.body);
    await project.save();

    return res.status(201).json({
      message: "Project successfully created!",
      project,
    });
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

const list = async (req, res) => {
  try {
    const projects = await Project.find();
    return res.json(projects);
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

const projectByID = async (req, res, next, id) => {
  try {
    const project = await Project.findById(id);

    if (!project) {
      return res.status(404).json({
        error: "Project not found",
      });
    }

    req.project = project;
    next();
  } catch (err) {
    return res.status(400).json({
      error: "Could not retrieve project",
    });
  }
};

const read = (req, res) => {
  return res.json(req.project);
};

const update = async (req, res) => {
  try {
    const project = Object.assign(req.project, req.body);
    await project.save();

    return res.json({
      message: "Project successfully updated!",
      project,
    });
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

const remove = async (req, res) => {
  try {
    await req.project.deleteOne();

    return res.json({
      message: "Project successfully deleted!",
    });
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

export default {
  create,
  list,
  projectByID,
  read,
  update,
  remove,
};
