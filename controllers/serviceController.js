const Service = require("../models/serviceSchema");

exports.addService = async (req, res) => {
  try {
    const service = new Service({
      categoryId: req.params.categoryId,
      name: req.body.name,
      type: req.body.type,
      priceOptions: req.body.priceOptions
    });
    await service.save();
    res.json(service);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getServices = async (req, res) => {
  const services = await Service.find({ categoryId: req.params.categoryId });
  res.json(services);
};

exports.updateService = async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.serviceId, req.body, { new: true });
    res.json(service);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteService = async (req, res) => {
  await Service.findByIdAndDelete(req.params.serviceId);
  res.json({ message: "Service deleted" });
};