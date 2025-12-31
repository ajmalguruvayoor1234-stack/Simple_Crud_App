const product = require('../model/product.model.js')


const GetProduct = async (req,res)=>{

      try {
    const GetProductt = await product.find({});
    res.status(200).json(GetProductt);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }

}

const GetProducts = async (req,res)=>{
    try{
           const {id} = req.params
        const GetId = await product.findById(id)
        res.status(200).json(GetId)

    }catch(error){
        res.status(500).json({message:error.message})

    }
}


const CreateProduct = async (req,res)=>{
    try {
    const NewProduct = await product.create(req.body);
    res.status(200).json(NewProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

const UpdateProduct = async (req,res)=>{
    try{
        const {id} =req.params;
        const EditProduct =await product.findByIdAndUpdate(id,req.body)

        if(!EditProduct){
            return res.status(400).json({message: "product not found"})
        }
        const UpdatedProduct = await product.findById(id);
        res.status(200).json(UpdatedProduct)


    }catch(error){
      res.status(500).json({message: error.message})
    }
}

const DeleteProduct = async (req,res)=>{
     try{
     const {id} = req.params
      const DeleteProduct = await product.findByIdAndDelete(id)
      if(!DeleteProduct){
        return res.status(404).json({message:"product not found"})
      }
      res.status(200).json({message:"product delete successfully"})

  }catch(error){
    res.status(500).json({message:message.error})
  }
}



module.exports ={
    GetProduct,
    GetProducts,
    CreateProduct,
    UpdateProduct,
    DeleteProduct
}