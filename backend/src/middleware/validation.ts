import { Request, Response, NextFunction } from 'express'
import { validationResult } from 'express-validator'

export const handleImputErrors = (req:Request,res: Response, next: NextFunction) => {
    //Manejo de errores con express-validator case handle
    
    let errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({ errors: errors.array() })
    }
    next()
}