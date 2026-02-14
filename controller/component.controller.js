const componentService = require('../service/component.service');

exports.addComponent = async (req, res) => {
  try {
    const component = await componentService.createComponent(req.body);
    res.status(201).json(component);
  } catch (error) {
    res.status(500).json({ message: "Error adding component" });
  }
};

exports.getComponents = async (req, res) => {
  try {
    const components = await componentService.getAllComponents();
    res.json(components);
  } catch (error) {
    res.status(500).json({ message: "Error fetching components" });
  }
};
exports.updateComponent = async (req, res) => {
  try {
    const updated = await componentService.updateComponent(
      req.params.id,
      req.body
    );
    res.json(updated);
  } catch (error) {
    console.log("UPDATE ERROR:", error); 
    console.error(error); // ADD THIS LINE
    res.status(500).json({ message: "Error updating component" });
  }
};
