const walletModel = require("../../models/walletModel");

async function deleteWalletController(req, res) {
  try {
    const { walletId } = req.body;

    const deletedWallet = await walletModel.findByIdAndDelete(walletId);

    if (!deletedWallet) {
      return res.status(404).json({
        error: true,
        success: false,
        message: "Wallet not found",
      });
    }

    res.status(200).json({
      error: false,
      success: true,
      message: "Wallet deleted successfully",
    });
  } catch (err) {
    res.status(400).json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
}

module.exports = deleteWalletController;
