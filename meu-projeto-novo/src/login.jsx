import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import styles from "./login.module.css";


function Login() {
    
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const navigate = useNavigate();

    async function enviarLogin(e) {
        e.preventDefault();
        try {
            if (!email || !senha) {
                return alert("Insira em todos os campos");
            }

            const response = await fetch("http://localhost:3000/login", {
                method: "POST",
                headers: { "Content-type": "application/json" },
                
                body: JSON.stringify({ email, senha }) 
            });

            const result = await response.json();

            if (result.sucesso) {
                alert("Login efetuado");
                navigate(`/dashboard?userId=${result.usuario.id}`);
            } else {
                alert(result.message || "Erro ao fazer login");
            }
        } catch (err) {
            console.error(err);
            alert("Erro ao conectar com o servidor");
        }
    }

    return (
        <div className={styles.container}>
            <form onSubmit={enviarLogin} className={styles.login}>
                <h1 className={styles.titulo}>Login</h1>
                <input
                    className={styles.input}
                    type="email"
                    value={email}
                    placeholder="Email"
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    className={styles.input}
                    type="password"
                    value={senha}
                    placeholder="Senha"
                    onChange={(e) => setSenha(e.target.value)}
                />
                <button type="submit" className={styles.botao}>Login</button>

                <p className={styles.pergunta}>
                Não tem conta? <Link to="/cadastro">Cadastre-se</Link>
            </p>
            </form>
            
        </div>
    );
}

export default Login;