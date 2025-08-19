const walletModel = require("../../models/walletModel");

async function getWalletsByUserController(req, res) {
  try {
    const { userId } = req.body;

    const wallets = await walletModel.find({ userId });

    res.status(200).json({
      error: false,
      success: true,
      wallets,
    });
  } catch (err) {
    res.status(400).json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
}

module.exports = getWalletsByUserController;
