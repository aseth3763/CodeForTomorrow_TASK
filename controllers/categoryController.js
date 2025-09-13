const Category = require("../models/categorySchema");
const Service = require("../models/serviceSchema");

exports.createCategory = async (req, res) => {
  try {
    const category = new Category({ name: req.body.name });
    await category.save();
    res.json(category);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getCategories = async (req, res) => {
  const categories = await Category.find();
  res.json(categories);
};

exports.updateCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(
      req.params.categoryId,
      req.body,
      { new: true }
    );
    res.json(category);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteCategory = async (req, res) => {
  const services = await Service.find({ categoryId: req.params.categoryId });
  if (services.length > 0)
    return res.status(400).json({ error: "Category not empty" });

  await Category.findByIdAndDelete(req.params.categoryId);
  res.json({ message: "Category deleted" });
};
