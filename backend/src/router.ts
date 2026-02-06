import { Router } from 'express';
import { body } from 'express-validator';
import { createAccount, login } from './handlers';
import { handleImputErrors } from './middleware/validation';

const router = Router();

router.get('/', (req,res) => {
    //res.send('Route (/) in DevTree')
    //console.log(req.body)
})

router.post('/auth/register',
    body('handle')
        .notEmpty()
        .withMessage('The username can not be empty'),
    body('name')
        .notEmpty()
        .withMessage('The full name can not be empty'),
    body('email')
        .isEmail(),
    body('password')
        .notEmpty()
        .withMessage('The password can not be empty')
        .isLength({ min: 8 })
        .withMessage('The password must be at least 6 characters long'),
    handleImputErrors,
    createAccount)

router.post('/auth/login',
    body('handle')
        .notEmpty()
        .withMessage('The username can not be empty'),
    body('password')
        .notEmpty()
        .withMessage('The password can not be empty')
        .isLength({ min: 8 }),
    handleImputErrors,
    login)

export default router; 

function isEmail() {
    throw new Error('Function not implemented.');
}
