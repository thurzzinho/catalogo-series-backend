//traz o Mongoose para poder desenhar a  tabela do banco de dados
const mongoose= require("mongoose")

// Desenha os campos da tabela (Schema) de cada série a ser salva 
const SerieSchema= new mongoose.Schema({

    //Nome e episodio são tipos diferentes 'String' para texto e 'Number' 
    //para numéro, sendo obrigatório preencher
    titulo:{type: String, required:true},
    episodioAtual:{type:Number, default:1},

    //Nota e Status a mesma coisa tipos diferentes para preencher a nota de 0 a 10
    // status a situação (ex: Asistido, Em andamento etc.)
    nota:{type:Number, default:0},
    status:{type:String, default:'Assistindo'},
})

module.exports=mongoose.model('serie', SerieSchema);