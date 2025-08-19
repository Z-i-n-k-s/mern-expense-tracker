const walletModel = require("../../models/walletModel");

async function createWalletController(req, res) {
  try {
    const { userId, name, balance, type, currency, isDefault, color } = req.body;

    const existingWallet = await walletModel.findOne({ userId, name });
    if (existingWallet) {
      return res.status(400).json({
        error: true,
        success: false,
        message: "Wallet with this name already exists",
      });
    }

    if (isDefault) {
      await walletModel.updateMany({ userId, isDefault: true }, { $set: { isDefault: false } });
    }

    const newWallet = new walletModel({ userId, name, balance, type, currency, isDefault, color });
    await newWallet.save();

    res.status(200).json({
      error: false,
      success: true,
      message: "Wallet created successfully",
      wallet: newWallet,
    });
  } catch (err) {
    res.status(400).json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
}

module.exports = createWalletController;
