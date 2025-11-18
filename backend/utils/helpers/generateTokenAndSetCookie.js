import jwt from 'jsonwebtoken';

const generateTokenAndSetCookie = (userID,res) =>{
const token = jwt.sign({userID},process.env.JWT_SECRET, {
    expiresIn: '15d',
})

res.cookie("jwt", token,{
    httpOnly: true, //more secure
    maxAge: 15 * 24 * 60 * 1000, // 15days
    sameSite:"strict",// csrf
});

return token;
};

export  default generateTokenAndSetCookie;