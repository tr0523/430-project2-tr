
//Redirects a user if their are not logged in
const requiresLogin = (req, res,next)=>{
    if(!req.session.account){
        return res.redirect('/');
    }
    return next();
}

//Redirects a user if they are not logged out
const requiresLogout = (req, res,next)=>{
    if(req.session.account){
        return res.redirect('/maker');
    }
    return next();
}

//Redirects a user if they are not using https
const requiresSecure = (req, res,next)=>{
    if(req.headers['x-forwarded-proto'] !== 'https'){
        return res.redirect(`https://${req.hostname}${req.url}`);
    }
    return next();
}

//Bypasses the check for https
const bypassSecure = (req, res,next)=>{
    return next();
}

module.exports.requiresLogin = requiresLogin;
module.exports.requiresLogout = requiresLogout;

if(process.env.NODE_ENV === 'production'){
    module.exports.requiresSecure = requiresSecure;
} else{
    module.exports.requiresSecure = bypassSecure;
}