const walletModel = require("../../models/walletModel");

async function editWalletController(req, res) {
  try {
    const { walletId, name, balance, type, currency, isDefault, color } = req.body;

    // Find the wallet first
    const wallet = await walletModel.findById(walletId);
    if (!wallet) {
      return res.status(404).json({
        error: true,
        success: false,
        message: "Wallet not found",
      });
    }

    // If name is being updated, check uniqueness
    if (name && name !== wallet.name) {
      const existingWallet = await walletModel.findOne({ _id: { $ne: walletId }, userId: wallet.userId, name });
      if (existingWallet) {
        return res.status(400).json({
          error: true,
          success: false,
          message: "Another wallet with this name already exists",
        });
      }
      wallet.name = name;
    }

    // Update other fields only if provided
    if (balance !== undefined) wallet.balance = balance;
    if (type) wallet.type = type;
    if (currency) wallet.currency = currency;
    if (color) wallet.color = color;

    // If setting as default, unset previous default
    if (isDefault === true && !wallet.isDefault) {
      await walletModel.updateMany({ userId: wallet.userId, isDefault: true }, { $set: { isDefault: false } });
      wallet.isDefault = true;
    } else if (isDefault === false) {
      wallet.isDefault = false;
    }

    await wallet.save();

    res.status(200).json({
      error: false,
      success: true,
      message: "Wallet updated successfully",
      wallet,
    });
  } catch (err) {
    res.status(400).json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
}

module.exports = editWalletController;
