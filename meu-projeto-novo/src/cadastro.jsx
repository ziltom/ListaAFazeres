import { useState } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import "./cadastro.css";

function Cadastro() {
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [confirmarSenha, setConfirmarSenha] = useState("");

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    function validarSenha(senha){
        return senha.length > 8 && /[A-Z]/.test(senha) && /[a-z]/.test(senha) && /[0-9]/.test(senha);
    }

    async function handleSubmit(e) {

        e.preventDefault();

        if (!nome || !email || !senha || !confirmarSenha){
            return alert("Preencha todos os campos");
        }

        if (!validarSenha(senha)){
            return alert("Senha deve ter 8+ caracteres, letras maiúsculas e números");
        }

        if (senha !== confirmarSenha){
            return alert("Senhas incompatíveis");
        }

        // PEGAR PARÂMETRO DA URL
        const indicaEmail = searchParams.get("indica");

        const res = await fetch("http://localhost:3000/usuarios", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nome, email, senha, indicaEmail })
        });

        const data = await res.json();

        if (data.sucesso) {
            alert("Sucesso!");
            navigate("/login");
        } else {
            alert(data.message);
        }
    }

    return (
        <div className="container">
            <form onSubmit={handleSubmit} className="form">

                <h2 className="titulo">Cadastro</h2>

                <input
                    className="input"
                    type="text"
                    placeholder="Nome"
                    onChange={(e) => setNome(e.target.value)}
                    required
                />

                <input
                    className="input"
                    type="email"
                    placeholder="Email"
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    className="input"
                    type="password"
                    placeholder="Senha"
                    onChange={(e) => setSenha(e.target.value)}
                    required
                />

                <input
                    className="input"
                    type="password"
                    placeholder="Confirmar Senha"
                    onChange={(e) => setConfirmarSenha(e.target.value)}
                    required
                />

                <button className="botao" type="submit">Cadastrar</button>

                <p className="login">
                    Já tem conta? <Link to="/login">Login</Link>
                </p>

            </form>
        </div>
    );
}

export default Cadastro;
