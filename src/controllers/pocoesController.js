import dados from "../models/dados.js";
const { pocoes } = dados;

// GET /pocoes 
const getAllPocoes = (req, res) => {
    let resultado = pocoes;

    res.status(200).json({
        total: resultado.length,
        data: resultado,
    });
};

// Rota de listar bruxo por ID (GetById)
const pocoesById = (req, res) => {
    const id = parseInt(req.params.id);
    const pocao = pocoes.find(p => p.id === id);
  
    if (pocao) {
      res.status(200).json(pocao);
    } else {
      res.status(404).json({
        mensagem: "Poção não encontrada!"
      });
    }
  };

  export {getAllPocoes, pocoesById}; 