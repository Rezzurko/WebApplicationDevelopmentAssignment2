
import Education from "../models/education.model.js";

const create = async (req, res) => {
  try {
    const education = new Education(req.body);
    await education.save();

    return res.status(201).json({
      message: "Education successfully created!",
      education,
    });
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

const list = async (req, res) => {
  try {
    const education = await Education.find();
    return res.json(education);
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

const educationByID = async (req, res, next, id) => {
  try {
    const education = await Education.findById(id);

    if (!education) {
      return res.status(404).json({
        error: "Education record not found",
      });
    }

    req.education = education;
    next();
  } catch (err) {
    return res.status(400).json({
      error: "Could not retrieve education record",
    });
  }
};

const read = (req, res) => {
  return res.json(req.education);
};

const update = async (req, res) => {
  try {
    const education = Object.assign(req.education, req.body);
    await education.save();

    return res.json({
      message: "Education successfully updated!",
      education,
    });
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

const remove = async (req, res) => {
  try {
    await req.education.deleteOne();

    return res.json({
      message: "Education successfully deleted!",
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
  educationByID,
  read,
  update,
  remove,
};
