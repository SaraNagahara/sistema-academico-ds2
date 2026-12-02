import pool from "../config/database.js";

function mapearAluno(registro){
    if(!registro) return null;
    return {
        id: registro.id,
        ra: registro.ra,
        nome: registro.nome,
        email: registro.email,
        curso: registro.curso,
         turma: registro.turma,


         ativo: Boolean(registro.ativo)
    };
}

const AlunoRepository = {

    async listar(){
        const sql = 
        `SELECT 
            id,
            ra,
            nome,
            email,
            curso,
            turma,
            ativo
        FROM alunos
        ORDER BY id
        `;

        const [registros] = await pool.execute(sql);

        return registros.map(mapearAluno);
    },

    async buscarPorId(id){
        const sql = 
        `SELECT 
            id,
            ra,
            nome,
            email,
            curso,
            turma,
            ativo
        FROM alunos
        WHERE id = ?
        LIMIT 1
        `;

        const [registros] = await pool.execute(sql, [id]);

        return mapearAluno(registros[0]);
    },

    async buscarPorRa(ra, idIgnorado = null){
        let sql;
        let valores;

        if(idIgnorado === null){
            sql = 
            `SELECT 
                id,
                ra,
                nome,
                email,
                curso,
                turma,
                ativo
            FROM alunos
            WHERE ra = ?
            LIMIT 1
            `;
            valores = [ra];
        }else{
            sql = 
            `SELECT 
                id,
                ra,
                nome,
                email,
                curso,
                turma,
                ativo
            FROM alunos
            WHERE ra = ? 
                AND id <> ?
            LIMIT 1
            `;
            valores = [ra, idIgnorado];
        }

        const [registros] = await pool.execute(sql, valores);

        return mapearAluno(registros[0]);
    },

    async cadastrar(dados){
        const sql = `
            INSERT INTO alunos (
            ra, 
            nome,
            email, 
            curso, 
            turma,
            ativo
            )
        VALUES (?, ?, ?, ?, ?, TRUE)
        
        `;

        const valores = [
            dados.ra,
            dados.nome,
            dados.email,
            dados.curso,
            dados.turma
        ];

        const [resultado] = await pool.execute(sql, valores);
        return AlunoRepository.buscarPorId(resultado.insertId);
    },

    async atualizar(id, dados){
        const sql = `
            UPDATE alunos
            SET 
                ra = ?,
                nome = ?,
                email = ?,
                curso = ?,
                turma = ?
            WHERE id = ?
        `;

        const valores = [
            dados.ra,
            dados.nome,
            dados.email,
            dados.curso,
            dados.turma,
            id
        ];

        await pool.execute(sql, valores);

        return AlunoRepository.buscarPorId(id);
    },

    async remover(id){
        const sql = `
            DELETE FROM alunos
            WHERE id = ?
        `;

        const [resultado] = await pool.execute(sql, [id]);

        return resultado.affectedRows;
    }


};

export default AlunoRepository;