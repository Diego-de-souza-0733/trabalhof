const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const path = require('path');
const db = require('./db');
const app = express();
app.use(cors());
app.use(express.json());
app.post('/cadUsuario', async (req,res)=>{
 let {nome,email,senha}=req.body||{};
 if([nome,email,senha].some(v=>typeof v!=='string'||!v.trim())) return res.status(400).json({error:'Preencha todos os campos'});
 nome=nome.trim().toLowerCase(); email=email.trim().toLowerCase();
 if(nome.length>100||email.length>255||Buffer.byteLength(senha)>72||!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({error:'Dados invalidos'});
 try {const hash=await bcrypt.hash(senha,10);const [r]=await db.execute('INSERT INTO usuarios (nome,email,senha) VALUES (?,?,?)',[nome,email,hash]);res.status(201).json({message:'Usuario cadastrado com sucesso!',id:r.insertId,nome,email});}
 catch(e){if(e.code==='ER_DUP_ENTRY')return res.status(409).json({error:'Nome ou email ja cadastrado'});console.error(e.message);res.status(500).json({error:'Erro ao cadastrar usuario'});}
});
app.post('/login',async(req,res)=>{
 let {email,senha}=req.body||{};
 if(typeof email!=='string'||typeof senha!=='string'||!email.trim()||!senha)return res.status(400).json({error:'Preencha todos os campos'});
 try {const [rows]=await db.execute('SELECT id,nome,email,senha FROM usuarios WHERE email=?',[email.trim().toLowerCase()]);const u=rows[0];if(!u||Buffer.byteLength(senha)>72||!(await bcrypt.compare(senha,u.senha)))return res.status(401).json({error:'Email ou senha incorretos'});res.json({message:'Login realizado com sucesso!',usuario:{id:u.id,nome:u.nome,email:u.email,foto:null}});}
 catch(e){console.error(e.message);res.status(500).json({error:'Erro ao realizar login'});}
});
app.get('/api/status',(req,res)=>res.json({message:'API D-Raw Clothing funcionando!'}));
app.get('/',(req,res)=>res.redirect('/mostrador.html'));
app.use(express.static(path.join(__dirname,'../front')));
app.listen(process.env.PORT||3000,()=>console.log('D-Raw Clothing: http://localhost:'+(process.env.PORT||3000)));
db.query('SELECT 1').then(()=>console.log('MySQL conectado!')).catch(e=>console.error('MySQL:',e.message));
