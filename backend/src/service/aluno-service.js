import AlunoModel from "../model/aluno-model.js";

import AlunoRepository
    from "../repository/aluno-repository.js";

const AlunoService = {
    async listar(){
        return AlunoRepository.listar();
    },

    async buscarPorId(id){
        const idNumerico =
            AlunoModel.converterId(id);

        if(idNumerico === null){
            return{
                sucesso: false,
                status: 400,
                mensagem: "Informe um ID válido."
            };
        }

        const aluno = await AlunoRepository.buscarPorId(idNumerico);

        if(!aluno){
            return{
                sucesso: false,
                status: 404,
                mensagem: "Aluno não encontrado."
            };
        }

        return{
            sucesso: true,
            status: 200,
            aluno
        };
    },

    async cadastrar(dados){
        const validacao = 
            AlunoModel.validarDados(dados);

            if(!validacao.sucesso){
                return validacao;
            }

            const alunoExistente =
                await AlunoRepository.buscarPorRa(validacao.dados.ra);

                if(alunoExistente){
                    return{
                        sucesso: false,
                        status: 400,
                        mensagem: "Já existe um aluno com esse RA."
                    };
                }

                const aluno =
                    await AlunoRepository.cadastrar(validacao.dados);

                return{
                    sucesso: true,
                    status: 201,
                    aluno
                };
    },

    async atualizar(id, dados){
        const idNumerico =
            AlunoModel.converterId(id);

        if(idNumerico === null){
            return{
                sucesso: false,
                status: 400,
                mensagem: "Informe um ID válido."
            };
        }

        const alunoAtual = await AlunoRepository.buscarPorId(idNumerico);

        if(!alunoAtual){
            return{
                sucesso: false,
                status: 404,
                mensagem: "Aluno não encontrado."
            };
        }

        const validacao =
            AlunoModel.validarDados(dados);

        if(!validacao.sucesso){
            return validacao;
        }

        const raExistente =
            await AlunoRepository.buscarPorRa(
                validacao.dados.ra,
                idNumerico
            );

            if(raExistente){
                return{
                    sucesso: false,
                    status: 409,
                    mensagem: "Já existe um aluno com esse RA."
                };
            }

            const aluno =
                await AlunoRepository.atualizar(
                    idNumerico,
                    validacao.dados
                );

                return {
                    sucesso: true,
                    status: 200,
                    aluno
                };
    },

    async remover(id){
        const idNumerico = AlunoModel.converterId(id);

        if(idNumerico === null){
            return{
                sucesso: false,
                status: 400,
                mensagem: "Informe um ID válido."
            };
        }

        const aluno = await AlunoRepository.buscarPorId(idNumerico);

        if(!aluno){
            return{
                sucesso: false,
                status: 404,
                mensagem: "Aluno não encontrado."
            };
        }

        await AlunoRepository.remover(idNumerico);

        return{
            sucesso: true,
            status: 200,
            aluno
        };
    }

};

export default AlunoService;