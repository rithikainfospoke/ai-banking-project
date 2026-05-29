const express = require('express');

const router = express.Router();

const multer = require('multer');

const {
  storage
} = require('../configs/cloudinary');

const upload = multer({
  storage
});

const {

  uploadTransaction,
  getAllTransactions

} = require('../controllers/transactionController');

router.post(

  '/upload',

  upload.single('file'),

  uploadTransaction

);

router.get(
  '/',
  getAllTransactions
);

module.exports = router;