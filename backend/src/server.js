import "dotenv/config";

import app from "./app.js";

import { testarConexao } from "./config/database.js";

const PORTA = Number(process.env.PORT) || 3000;

const HOST = "0.0.0.0";

async function iniciarServidor() {

    try{

        await testarConexao();

        console.log("Conexão com o MySQL realizada com sucesso.");

    app.listen(PORTA, HOST, () => {
    console.log(
        `Servidor Express disponível em ` + ` http://localhost:${PORTA}`
    );
    
    });

    }catch(erro){

        console.error("Não foi possível conectar ao MySQL:", erro.message);

        process.exit(1);
    }


    

}

iniciarServidor();

