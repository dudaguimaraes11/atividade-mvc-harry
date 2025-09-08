import dados from "../models/dados.js";
const { animais } = dados;

// GET /animais 
const getAllAnimais = (req, res) => {
    let resultado = animais;

    res.status(200).json({
        total: resultado.length,
        data: resultado,
    });
};

// Rota de listar bruxo por ID (GetById)
const animaisById = (req, res) => {
    const id = parseInt(req.params.id);
    const animal = animais.find(b => b.id === id);
  
    if (animal) {
      res.status(200).json(animal);
    } else {
      res.status(404).json({
        mensagem: "Animal não encontrado!"
      });
    }
  };

export {getAllAnimais, animaisById}; 