const jwt = require("jsonwebtoken");

//middleware verifyToken sirve para proteger rutas verificando si el cliente (por ejemplo, el frontend) envió un token JWT válido en la cabecera de la petición.
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization; //adquiere el token del header
  if (!authHeader) return res.status(401).send("No hay token");

  const token = authHeader.split(" ")[1]; //extraemos directamente el token
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => { //la función verify() decodifica el token y verifica que no haya sido alterado. Si todo está bien, te devuelve ese mismo payload original (el objeto { id, email }) en la variable decoded.
    if (err) return res.status(403).send("Token inválido");
    req.user = decoded; 
    next(); //Llama a next() para que Express pase al siguiente middleware o al controlador de la ruta protegida.
  });
};

module.exports = verifyToken;

//se observa que no usamos el ifelse ya que estamos usando el return temprano para mejora la claridad del código y la simplicidad.