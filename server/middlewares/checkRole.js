module.exports = (rolesPermitidos) => {
    
    return (req, res, next) => {  
    if (!rolesPermitidos.includes(req.user.role)) { //si dentro del array rolesPermitidos esta el rol que definimos en el payload, entonces usa el next para poder ya entrar al controlador
      return res.status(403).json({ error: "No tienes permisos" });
    }
    next();
  };
};