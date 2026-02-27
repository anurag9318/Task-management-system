import jwt from 'jsonwebtoken'

// export function verifyToken(req, res, next) {
//     try {
//         const authHeader = req.headers.authorization;

//         if (!authHeader) {
//             return res.status(400).json({
//                 message: "Token required"
//             });
//         }

//         // format: Bearer token
//         const token = authHeader.split(" ")[1];

//         jwt.verify(token, JWT_SECRET_KEY, (err, decoded) => {
//             if (err) {
//                 return res.status(401).json({
//                     message: "Invalid or expired token"
//                 });
//             }
//             else {
//                 req.user = decoded
//                 next()
//             }
//         });
//     } catch (error) {
//         return res.status(500).json({
//             success: false,
//             code: 500,
//             message: "Internal server error"
//         })
//     }
// }

export const verifyToken = (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: "No token Provided.."
        })
    }
    const token = authHeader.split(" ")[1];
    try {
        const decoded = jwt.verify(token, "JWT_SECRET_KEY")
        req.user = decoded; // attach user data
        next();
    } catch (error) {
        res.status(501).json({
            message: "Invalid Token"
        })
    }
}

