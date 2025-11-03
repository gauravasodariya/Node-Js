const express = require('express')
const router = express.Router()

const sideController = require('../controllers/sideController')
const loadCommonData = require('../middleware/loadCommonData')

router.use(loadCommonData)

router.get('/',sideController.index)
router.get('/category/:name',sideController.articleByCategory)
router.get('/single/:id',sideController.singleArticle) 
router.get('/search',sideController.search) 
router.get('/author/:name',sideController.author) 
router.post('/single/:id/comment',sideController.addComment) 

router.use((req, res, next) => { 
  res.status(404).render('404',{
    message: 'Page not found'
  })
});

// 500 Error Handler
router.use((err, req, res, next) => { 
  const status = err.status||500;
  
  res.status(status).render('errors',{
    message: err.message||'Something went wrong',
    status
  })
});

module.exports = router