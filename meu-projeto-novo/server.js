import express from "express";
import mysql from "mysql2/promise";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());




const dbConfig = {
    host: "localhost",
    user: "", //SeuUser
    password: "", //SuaSenha
    database: "" //SeuProjeto
};

const pool = mysql.createPool(dbConfig);

// Testar conexão
(async () => {
    try {
        const conn = await pool.getConnection();
        console.log("✅ Conectado ao MySQL");
        conn.release();
    } catch (err) {
        console.error("❌ Erro ao conectar:", err);
    }
})();




app.post("/usuarios", async (req, res) => {
    const { nome, email, senha, indicaEmail } = req.body;

    if (!email || !senha || !nome) {
        return res.status(400).json({ message: "Preencha todos os campos" });
    }

    try {
        let indicaId = null;
        if (indicaEmail) {
            const [rows] = await pool.execute("SELECT id FROM usuarios WHERE email = ?", [indicaEmail]);
            if (rows.length > 0) indicaId = rows[0].id;
        }

        // Gera um link simples para não violar o NOT NULL do seu banco
        const link = `http://localhost:5173/cadastro?indica=${encodeURIComponent(email)}`;

        await pool.execute(
            `INSERT INTO usuarios (nome, email, senha, pontos, link, indicaId) VALUES (?, ?, ?, 0, ?, ?)`,
            [nome, email, senha, link, indicaId]
        );

        if (indicaId) {
            await pool.execute("UPDATE usuarios SET pontos = pontos + 1 WHERE id = ?", [indicaId]);
        }

        res.json({ sucesso: true, message: "Usuário cadastrado!" });
    } catch (err) {
        console.error(err);
        if (err.code === "ER_DUP_ENTRY") return res.status(400).json({ message: "Email já cadastrado" });
        res.status(500).json({ message: "Erro ao cadastrar usuário" });
    }
});


app.post("/login", async (req, res) => {

    const { email, senha } = req.body;

    if (!email || !senha) {
        return res.status(400).json({ message: "Preencha email e senha" });
    }

    try {

        const [rows] = await pool.execute(
            "SELECT * FROM usuarios WHERE email = ?",
            [email]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: "Usuário não encontrado" });
        }

        const user = rows[0];

        if (user.senha !== senha) {
            return res.status(401).json({ message: "Senha incorreta" });
        }

        delete user.senha;

        res.json({ sucesso: true, usuario: user });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erro no login" });
    }

});


app.get("/usuarios", async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT id, nome, email, pontos FROM usuarios");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erro ao buscar usuários no /usuarios" });
  }
});



app.get("/usuarios/:id", async (req, res) => {

    const id = req.params.id;

    try {

        const [rows] = await pool.execute(
            "SELECT id, nome, email, pontos, indicaId, link  FROM usuarios WHERE id = ?",
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: "Usuário não encontrado" });
        }

        res.json(rows[0]);

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erro ao buscar usuário no /usuarios:id" });
    }

});



app.post("/tarefas", async (req, res) => {

    const { texto, usuario_id } = req.body;

    if (!texto) {
        return res.status(400).json({ message: "Digite uma tarefa" });
    }

    try {

        await pool.execute(
            `INSERT INTO tarefas (texto, concluida, usuario_id)
             VALUES (?, false, ?)`,
            [texto, usuario_id]
        );

        res.json({ sucesso: true, message: "Tarefa criada!" });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erro ao criar tarefa" });
    }

});



app.get("/tarefas/:usuario_id", async (req, res) => {

    const usuarioId = req.params.usuario_id;

    try {

        const [rows] = await pool.execute(
            "SELECT * FROM tarefas WHERE usuario_id = ?",
            [usuarioId]
        );

        res.json(rows);

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erro ao buscar tarefas" });
    }

});



app.put("/tarefas/:id", async (req, res) => {

    const id = req.params.id;
    const { concluida } = req.body;

    try {

        await pool.execute(
            "UPDATE tarefas SET concluida = ? WHERE id = ?",
            [concluida, id]
        );

        res.json({ sucesso: true });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erro ao atualizar tarefa" });
    }

});


app.delete("/tarefas/:id", async (req, res) => {

    const id = req.params.id;

    try {

        await pool.execute(
            "DELETE FROM tarefas WHERE id = ?",
            [id]
        );

        res.json({ sucesso: true });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erro ao deletar tarefa" });
    }

});



app.listen(3000, () => {
    console.log("🚀 Servidor rodando em http://localhost:3000");
});
