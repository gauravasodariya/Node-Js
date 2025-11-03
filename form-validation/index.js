const express = require('express');
const app = express();

app.listen(3000, () => {
    console.log('server started on port 3000');
});


app.set('view engine', 'ejs'); 
app.use(express.json()); //express.json() middleware is used to parse JSON bodies into JavaScript objects
app.use(express.urlencoded({ extended: false })); 

const { body, validationResult } = require('express-validator');

var validationRegistration =[
    body('username')
    .notEmpty().withMessage('Username is required')
    .isLength({min : 3}).withMessage('Username is must be at least 3 character long.')
    .isAlpha().withMessage('Username must contain onlt letters.')
    .trim()

    //custom validation
    .custom(value=>{
        if(value=='admin'){
            throw new Error('Username admin is not allowed')
        }
    }),

    body('email')
    .isEmail().withMessage('Please provide valid Email id')
    .normalizeEmail(),

    body('password')
    .isLength({min : 5,max: 10}).withMessage('Password must be between 5 and 10 character long')
    .isStrongPassword().withMessage('Passoword must be strong'),

    body('age')
    .isNumeric().withMessage('Age must be numeric')
    .isInt({min : 18}).withMessage('Age must be atleast 18 years old'),

    body('city')
    .isIn(['Delhi','Mumbai','Goa','Agra']).withMessage('City must be Delhi, Mumbai,Goa or Agra')
]

app.get('/', (req, res) => {
    res.render('myForm',{error:0});
})
app.post('/submit', validationRegistration,(req, res) => {
    const error=validationResult(req);
    if(error.isEmpty())
    {
        res.send(req.body);
    }
    else
    {
        res.render('myForm',{error : error.array()});
    }
});