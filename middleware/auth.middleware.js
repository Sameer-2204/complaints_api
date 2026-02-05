const authmiddleware=(req,res,next)=>{
    console.log("AUTH: Auth checked.")
    next();
}

export default authmiddleware;