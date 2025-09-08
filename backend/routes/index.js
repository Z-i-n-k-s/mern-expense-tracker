const express = require('express')

const router = express.Router()

const userSignUpController = require("../controller/User/userSignUp")
const userSignInController = require("../controller/User/userSignIn")
const userDetailsController = require('../controller/User/userDetails')
const authToken = require('../middleware/authToken')
const userLogout = require('../controller/User/userLogout')
const allUsers = require('../controller/User/allUsers')
const updateUser = require('../controller/User/updateUser')
const userSearchController = require('../controller/User/userSearch')
const userDeleteController = require('../controller/User/userDelete')

const updateProfile = require('../controller/User/updateProfile')
const userForgotPass = require('../controller/User/userForgotPass')
const userResetPass = require('../controller/User/userResetPass')
const verifyResetToken = require('../controller/User/verifyResetToken')
const createWalletController = require('../controller/Walets/createWalletController')
const deleteWalletController = require('../controller/Walets/deleteWalletController')
const editWalletController = require('../controller/Walets/editWalletController')
const getWalletsByUserController = require('../controller/Walets/getWalletsByUserController')
const createCategoryController = require('../controller/Categories/createCategoryController')
const deleteCategoryController = require('../controller/Categories/deleteCategoryController')
const getCategoriesByUserController = require('../controller/Categories/getCategoriesByUserController')
const createTransactionController = require('../controller/Transactions/createTransactionController')
const getTransactionsByUserController = require('../controller/Transactions/getTransactionsByUserController')
const getTransactionsByUserAndWalletController = require('../controller/Transactions/getTransactionsByUserAndWalletController')
const getTransactionsByUserAndCategoryController = require('../controller/Transactions/getTransactionsByUserAndCategoryController')


router.post("/signup",userSignUpController)
router.post("/signin",userSignInController)
router.get("/user-details",authToken,userDetailsController)
router.get("/userLogout",userLogout)


// Forgot password (send email)
router.post("/forgot-password", userForgotPass);

// Reset password (use token + new password)
router.post("/reset-password", userResetPass);

router.get("/verify-reset-token/:token", verifyResetToken);


//admin panel
router.get("/all-user",authToken,allUsers)
router.post("/user-search",userSearchController)
router.post("/update-user",authToken,updateUser)
router.post("/update-profile",authToken,updateProfile)
router.post("/delete-user",authToken,userDeleteController)

// Wallet Routes
router.post("/create-wallet", authToken, createWalletController);        
router.post("/delete-wallet", authToken, deleteWalletController);       
router.post("/edit-wallet", authToken, editWalletController);           
router.post("/get-wallets", authToken, getWalletsByUserController);   

// Category Routes
router.post("/create-category", authToken, createCategoryController);
router.post("/delete-category", authToken, deleteCategoryController);
router.post("/get-categories", authToken, getCategoriesByUserController);

// Transactions Routes
router.post("/create-transaction", authToken, createTransactionController);
router.post("/get-transactions-by-user", authToken, getTransactionsByUserController);
router.post("/get-transactions-by-wallet", authToken, getTransactionsByUserAndWalletController);
router.post("/get-transactions-by-category", authToken, getTransactionsByUserAndCategoryController);



module.exports = router