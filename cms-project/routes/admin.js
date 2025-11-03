const express = require('express')
const router = express.Router()
const {loginPage,adminLogin,logout,dashboard,settings} = require('../controllers/userController')

const {allUsers,addUserPage,addUser,updateUserPage,updateUser,deleteUser} = require('../controllers/userController')

const {allCategory,addCategoryPage,addCategory,updatCategoryPage,updatCategory,deletCategory} = require('../controllers/categoryController')

const {allArticle,addArticlePage,addArticle,updateArticlePage,updateArticle,deleteArticle} = require('../controllers/articleController')

const {allComments,updateCommentStatus,deleteComment} = require('../controllers/commentController')

const islogin = require('../middleware/isLogin')
const isadmin = require('../middleware/isAdmin')
const isValid = require('../middleware/validation');
const upload = require('../middleware/multer');

//login routes
router.get('/',loginPage)
router.post('/index',adminLogin)
router.get('/logout',logout)
router.get('/dashboard',islogin,dashboard,)
router.get('/settings',islogin,isadmin,settings)


//user crud routes
router.get('/users',islogin,isadmin,allUsers)
router.get('/add-user',islogin,isadmin,addUserPage)
router.post('/add-user',islogin,isadmin,addUser)
router.get('/update-user/:id',islogin,isadmin,updateUserPage)
router.post('/update-user/:id',islogin,isadmin,updateUser)
router.delete('/delete-user/:id',islogin,isadmin,deleteUser)

//category crud routes
router.get('/category',islogin,allCategory)
router.get('/add-category',islogin,isadmin,addCategoryPage)
router.post('/add-category',islogin,isadmin,addCategory)
router.get('/update-category/:id',islogin,isadmin,updatCategoryPage)
router.post('/update-category/:id',islogin,isadmin,updatCategory)
router.delete('/delete-category/:id',islogin,isadmin,deletCategory)

//article crud routes
router.get('/articles',islogin,allArticle)
router.get('/add-article',islogin,addArticlePage)
router.post('/add-article',islogin,upload.single('image'),addArticle)
router.get('/update-article/:id',islogin,updateArticlePage)
router.post('/update-article/:id',islogin,upload.single('image'),updateArticle)
router.delete('/delete-article/:id',islogin,deleteArticle)

//comment routes
router.get('/comments',islogin,allComments)
router.put('/update-comment-status/:id',islogin,updateCommentStatus)
router.get('/delete-coment/:id',islogin,deleteComment)

router.use(islogin,(req, res, next) => { 
  res.status(404).render('admin/404',{
    message: 'Page not found',
    role: req.role 
  })
});

// 500 Error Handler
router.use(islogin, (err, req, res, next) => { 
  console.error(err.stack);
  const status = err.status || 500;
  let view;
  switch (status) {
    case 401:
      view = 'admin/401';
      break;
    case 404:
      view = 'admin/404';
      break;
    case 500:
      view = 'admin/500';
      break;
    default:
      view = 'admin/500';
  }
  res.status(status).render(view,{
    message: err.message || 'Something went wrong',
    role: req.role 
  })
});
module.exports = router