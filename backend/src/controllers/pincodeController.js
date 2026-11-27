exports.checkPincode = (req, res, next) => {
  try {
    const { pincode } = req.params;

    if (!pincode || !/^\d{6}$/.test(pincode.trim())) {
      return res.status(400).json({
        success: false,
        serviceable: false,
        message: 'Please provide a valid 6-digit Indian postal pincode.'
      });
    }

    const pin = pincode.trim();
    const firstDigit = pin[0];

    // Commercial Logistics Zones
    let zone = "North/West Heavy Industrial Corridor";
    let slaDays = "3-5 Business Days";

    if (['1', '2'].includes(firstDigit)) {
      zone = "Northern Powerlifting Zone (Delhi-NCR, Punjab, Haryana, UP)";
      slaDays = "2-4 Business Days";
    } else if (['3', '4'].includes(firstDigit)) {
      zone = "Western Rigging Corridor (Maharashtra, Gujarat, Goa)";
      slaDays = "2-3 Business Days (Express Factory Dispatch)";
    } else if (['5', '6'].includes(firstDigit)) {
      zone = "Southern Athletic Zone (Karnataka, Tamil Nadu, Telangana, Kerala)";
      slaDays = "3-5 Business Days";
    } else {
      zone = "Eastern/Central Hub (Bengal, Bihar, Odisha, MP)";
      slaDays = "4-6 Business Days";
    }

    res.status(200).json({
      success: true,
      pincode: pin,
      serviceable: true,
      zone,
      transitSla: `${slaDays} (Air-Cushioned Pallet Drop)`,
      technicianAssemblyAvailable: true,
      freightCost: 0,
      freightPromo: "FREE (Diwali Pro Milestone Unlocked)",
      message: `Verified: Palletized heavy logistics and certified rigging technicians are operational in ${pin}.`
    });
  } catch (error) {
    next(error);
  }
};
