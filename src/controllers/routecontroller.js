const findPath = require("../services/pathfinding");

exports.getRoute = async (req, res) => {

  try {

    const { start, end } = req.params;

    const path = await findPath(start, end);

    res.json({
      route: path
    });

  } catch (error) {

    res.status(500).json({
      error: "Erro ao calcular rota"
    });

  }

};