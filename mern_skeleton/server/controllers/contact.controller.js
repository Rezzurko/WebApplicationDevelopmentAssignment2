
import Contact from "../models/contact.model.js";

const create = async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();

    return res.status(201).json({
      message: "Contact successfully created!",
      contact,
    });
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

const list = async (req, res) => {
  try {
    const contacts = await Contact.find();
    return res.json(contacts);
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

const contactByID = async (req, res, next, id) => {
  try {
    const contact = await Contact.findById(id);

    if (!contact) {
      return res.status(404).json({
        error: "Contact not found",
      });
    }

    req.contact = contact;
    next();
  } catch (err) {
    return res.status(400).json({
      error: "Could not retrieve contact",
    });
  }
};

const read = (req, res) => {
  return res.json(req.contact);
};

const update = async (req, res) => {
  try {
    const contact = Object.assign(req.contact, req.body);
    await contact.save();

    return res.json({
      message: "Contact successfully updated!",
      contact,
    });
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

const remove = async (req, res) => {
  try {
    await req.contact.deleteOne();

    return res.json({
      message: "Contact successfully deleted!",
    });
  } catch (err) {
  console.error(err);

  return res.status(400).json({
    error: err.message,
  });
}
};

export default {
  create,
  list,
  contactByID,
  read,
  update,
  remove,
};
