import {body,validationResult} from 'express-validator';
const validate=async(req,res,next)=>{
    const errors=validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()});
    }
    next();
}
export const registeruserValidationRule=[
    body('email').isEmail().withMessage("Invalid email address"),
    body('password').isLength({min:6}).withMessage("Password must be atleast 6 characters long"),
    body('fullname.firstName').notEmpty().withMessage("First name is required"),
    body('fullname.lastName').notEmpty().withMessage('last name is required'),
    validate
]
