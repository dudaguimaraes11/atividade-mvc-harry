import dados from "../models/dados.js";
const { bruxos } = dados;

// Rota de listar todos os bruxos (GET)
const getAllBruxos = (req, res) => {
    let resultado = bruxos;

    res.status(201).json({
        total: resultado.length,
        data: resultado,
    });
};

// Rota de listar bruxo por ID (GetById)
const bruxosById = (req, res) => {
    const id = parseInt (req.params.id);
    const bruxo = bruxos.find(b => b.id === id);
  
    if (bruxo) {
      res.status(200).json(bruxo);
    } else {
      res.status(404).json({
        mensagem: "Bruxo não encontrado!"
      });
    }
  };

export {getAllBruxos, bruxosById}; 