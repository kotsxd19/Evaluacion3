import BoletoModels from "../Models/Boletos.js"

const BoletosController = {}

//GET
BoletosController.getDatos = async (req, res) => {
    const Boletos = await BoletoModels.find();
    res.json(Boletos)
}

//INSERT
BoletosController.insertData = async (req, res) => {
    const {
        customerId,
    quantity,
    purchaseDate,
    total,
    paymentStatus,
    transactonId
    } = req.body

    const newBoleto = new BoletoModels({
        customerId,
    quantity,
    purchaseDate,
    total,
    paymentStatus,
    transactonId
    })
    await newBoleto.save();
    res.json({message: "boleto guardado"})
}

//DELETE
BoletosController.deleteBoletos = async (req, res) => {
    await BoletoModels.findByIdAndDelete(req.params.id)
    res.json({message: "boleto eliminado"})
}

//UPDATE
BoletosController.updateBoletos = async (req, res) => {
    const {
        customerId,
    quantity,
    purchaseDate,
    total,
    paymentStatus,
    transactonId
    } = req.body

    await BoletoModels.findByIdAndUpdate(req.params.id, {
        customerId,
    quantity,
    purchaseDate,
    total,
    paymentStatus,
    transactonId
    })

    res.json({message: "Boleto actualizado"})
}

export default BoletosController





