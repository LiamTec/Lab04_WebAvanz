// "Base de datos" en memoria para transformers
const transformers = [];

const transformersPage = (req, res) => {
    res.render("transformers", { transformers });
};

const saveTransformer = (req, res) => {
    const { nombre, bando, altMode, planeta, habilidad } = req.body;
    
    // Crear nuevo transformer con ID único
    const newTransformer = {
        id: transformers.length + 1,
        nombre,
        bando,
        altMode,
        planeta,
        habilidad,
        fechaCreacion: new Date().toLocaleDateString()
    };
    
    // Guardar en memoria
    transformers.push(newTransformer);
    
    // Redirigir a la misma página para ver el nuevo registro
    res.redirect('/transformers');
};

const transformersController = {
    transformersPage,
    saveTransformer
};

module.exports = transformersController;