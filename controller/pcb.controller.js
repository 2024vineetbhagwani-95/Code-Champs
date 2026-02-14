const pcbService = require('../service/pcb.service');

exports.addPCB = async (req, res) => {
  try {
    const pcb = await pcbService.createPCB(req.body);
    res.status(201).json(pcb);
  } catch (error) {
    res.status(500).json({ message: "Error creating PCB" });
  }
};
