const mongoose = require('mongoose')




const Schema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    cartData:{
        type:Object,
        default:{}
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
      }
  
  } , {minimize:false} )
  
  
  
  const userrmodel = new mongoose.model('ctrl', Schema)
  module.exports = userrmodel