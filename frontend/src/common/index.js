import SignUP from "../pages/SignUP";

const backendDomin = process.env.REACT_APP_BACKEND_URL; //"http://localhost:8080"

const SummaryApi = {
  signUP: {
    url: `${backendDomin}/api/signup`,
    method: "post",
  },
  signIn: {
    url: `${backendDomin}/api/signin`,
    method: "post",
  },
  current_user: {
    url: `${backendDomin}/api/user-details`,
    method: "get",
  },
  forgotPassword: {
    url: `${backendDomin}/api/forgot-password`,
    method: "post",
  },
  verifyResetToken: {
    url: `${backendDomin}/api/verify-reset-token`,
    method: "get",
  },
  resetPassword: {
    url: `${backendDomin}/api/reset-password`,
    method: "post",
  },
  logout_user: {
    url: `${backendDomin}/api/userLogout`,
    method: "get",
  },
  allUser: {
    url: `${backendDomin}/api/all-user`,
    method: "get",
  },
  updateUser: {
    url: `${backendDomin}/api/update-user`,
    method: "post",
  },
  updateProfile: {
    url: `${backendDomin}/api/update-profile`,
    method: "post",
  },
  deleteUser: {
    url: `${backendDomin}/api/delete-user`,
    method: "post",
  },
  createWallet: {
    url: `${backendDomin}/api/create-wallet`,
    method: "post",
  },
  editWallet: {
    url: `${backendDomin}/api/edit-wallet`,
    method: "post",
  },
  deleteWallet: {
    url: `${backendDomin}/api/delete-wallet`,
    method: "post",
  },
  getWallets: {
    url: `${backendDomin}/api/get-wallets`,
    method: "post",
  },
  createCategory: {
    url: `${backendDomin}/api/create-category`,
    method: "post",
  },
  deleteCategory: {
    url: `${backendDomin}/api/delete-category`,
    method: "post",
  },
  getCategories: {
    url: `${backendDomin}/api/get-categories`,
    method: "post",
  },
  
  // Transactions
  createTransaction: {
    url: `${backendDomin}/api/create-transaction`,
    method: "post"
  },
  getTransactionsByUser: {
    url: `${backendDomin}/api/get-transactions-by-user`,
    method: "post"
  },
  getTransactionsByWallet: {
    url: `${backendDomin}/api/get-transactions-by-wallet`,
    method: "post"
  },
  getTransactionsByCategory: {
    url: `${backendDomin}/api/get-transactions-by-category`,
    method: "post"
  },

};

export default SummaryApi;
