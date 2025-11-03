const { body } = require('express-validator');

const loginValidation = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .matches(/^\S+$/).withMessage('Email must not contain spaces')
    // .isLength({ min: 4, max: 10 }).withMessage('Email must be 4 to 10 characters long')
    .isEmail().withMessage('Invalid email format'),

  body('password')
    .trim()
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 5, max: 12 }).withMessage('Password must be 5 to 12 characters long')
];
const userValidation=[
    body('username')
    .trim()
    .notEmpty().withMessage('Username is required')
    .matches(/^\S+$/).withMessage('Username must not contain spaces')
    .isLength({ min: 5, max: 10 }).withMessage('username must be 5 to 10 characters long'),

    body('password')
    .trim()
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 5, max: 12 }).withMessage('Password must be 5 to 12 characters long'),

    body('role')
    .trim()
    .notEmpty().withMessage('Role is required')
    .isIn(['author','admin']).withMessage('Role must be author or admin')

]
const userUpdateValidation=[
    body('username')
    .trim()
    .notEmpty().withMessage('Username is required')
    .isLength({ min: 2, max: 10 }).withMessage('username must be 5 to 10 characters long'),

    body('password')
    .optional({checkFalsy:true})
    .isLength({ min: 5, max: 12 }).withMessage('Password must be 5 to 12 characters long'),

    body('role')
    .trim()
    .notEmpty().withMessage('Role is required')
    .isIn(['author','admin']).withMessage('Role must be author or admin')

]
const categoryValidation=[
    body('name')
    .trim()
    .notEmpty().withMessage('Category name is required')
    .matches(/^\S+$/).withMessage('Category must not contain spaces')
    .isLength({ min: 3, max: 10 }).withMessage('Category must be 3 to 10 characters long'),

    body('description')
    .trim()
    .isLength({max : 100}).withMessage('Description must be at most 100 character long')

]
const articleValidation=[
    body('title')
        .trim()
        .notEmpty().withMessage('Title is required')
        .isLength({ min: 5, max: 100 }).withMessage('Title must be 5 to 100 characters long'),

    body('content')
        .trim()
        .notEmpty().withMessage('Content is required')
        .isLength({ min: 5, max: 500 }).withMessage('Content must be 5 to 500 characters long'),

    body('category')
        .trim()
        .notEmpty().withMessage('Category is required')
]
module.exports = { 
    loginValidation,
    userValidation,
    userUpdateValidation,
    categoryValidation,
    articleValidation
 };
