const { readDB, writeDB } = require('../config/db');

exports.createConsultation = (req, res, next) => {
  try {
    const { name, facility, email, phone, scope, message } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and phone/WhatsApp are required for B2B consultation dispatch.'
      });
    }

    const ticketId = `CNS-${Math.floor(10000 + Math.random() * 90000)}`;
    const newConsultation = {
      ticketId,
      name,
      facility: facility || 'Commercial Gym Project',
      email,
      phone,
      scope: scope || 'Commercial Facility 3D Outfitting',
      message: message || '',
      createdAt: new Date().toISOString(),
      status: 'LEAD_ASSIGNED_TO_ENGINEER'
    };

    const db = readDB();
    if (!db.consultations) db.consultations = [];
    db.consultations.unshift(newConsultation);
    writeDB(db);

    res.status(201).json({
      success: true,
      ticketId,
      message: `Consultation request dispatched! Senior Rigging Engineer assigned for ${name}.`,
      data: newConsultation
    });
  } catch (error) {
    next(error);
  }
};
