import { useState } from "react";
import { useNavigate, Link, } from "react-router-dom";
import { useSearchParams } from "react-router-dom";
import { useEffect } from "react";
import styles from "./Dashboard.module.css";
function Dashboard(){
    const [nome, setNome]= useState("")
    const [pontos, setPontos]= useState("")
    const [link, setLink]= useState("")
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const userId = searchParams.get("userId")
    const [listaTarefas, setListaTarefas]=useState([])
    const [addTarefa, setAddTarefa]= useState("")


    async function mostrarUsuario(){

        try{
            const response = await fetch(`http://localhost:3000/usuarios/${userId}`);
            const result = await response.json();

            setNome(result.nome);
            setPontos(result.pontos);
            setLink(result.link);
            

        } catch(err){
            console.log(err);
            console.log("Erro na function 'mostrarUsuario()'")
        }

    }

    async function mostrarTarefas(){
         const response = await fetch(`http://localhost:3000/tarefas/${userId}`);
         const result = await response.json();

         setListaTarefas(result)
    }
    
     async function copiarLink(){
        await navigator.clipboard.writeText(link);
        alert("Link copiado")
    }

    function sair(){
        navigate("/login")
    }

    async function criarTarefa(e){

        try{
            e.preventDefault()
            const response = await fetch(`http://localhost:3000/tarefas`, {
                method: "POST",
                headers: {"Content-type": "application/json"},
                body: JSON.stringify({
    texto: addTarefa,
    usuario_id: userId
})

            });
            setAddTarefa("");
            mostrarTarefas();


        } catch(err){
            console.log(err)
            console.log("Erro ao criar tarefa")
        }
        
    }

    async function atualizarTarefa(id, status){
        const response = await fetch(`http://localhost:3000/tarefas/${id}`, {
            method: "PUT",
            headers: {"Content-type": "application/json"},
            body: JSON.stringify({concluida: !status})

        })
        mostrarTarefas();
    }

    async function removerTarefa(id){
         const response = await fetch(`http://localhost:3000/tarefas/${id}`, {
            method: "DELETE",
    
        })
         mostrarTarefas();
    }

    useEffect(()=>{
        mostrarTarefas();
        mostrarUsuario();
    }, [userId])

   return (
  <div className={styles.container}>
    <h1 className={styles.titulo}>Seja bem-vindo, {nome}</h1>
    <p className={styles.info}>Seus pontos: {pontos}</p>

    <div className={styles.linkBox}>
      <input className={styles.input} value={link || ""} readOnly />
      <button className={`${styles.botaoBase} ${styles.botaoAzul}`} onClick={copiarLink}>
        Copiar Link
      </button>
    </div>

    <h2>Sua lista</h2>

    <form onSubmit={criarTarefa} className={styles.formTarefa}>
      <input
        className={styles.inputTarefa}
        value={addTarefa}
        onChange={(e) => setAddTarefa(e.target.value)}
        placeholder="Insira uma tarefa"
      />
      <button className={`${styles.botaoBase} ${styles.botaoVerde}`}>Add</button>
    </form>

    <ul className={styles.lista}>
      {listaTarefas.map((i) => (
        <li key={i.id} className={styles.item}>
          <span className={i.concluida ? styles.concluida : styles.texto}>{i.texto}</span>
          <div className={styles.botoes}>
            <button
              className={`${styles.botaoBase} ${styles.botaoVerde}`}
              onClick={() => atualizarTarefa(i.id, i.concluida)}
            >
              {i.concluida ? "Desmarcar" : "Concluir"}
            </button>
            <button
              className={`${styles.botaoBase} ${styles.botaoVermelho}`}
              onClick={() => removerTarefa(i.id)}
            >
              Deletar
            </button>
          </div>
        </li>
      ))}
    </ul>

    <button
      className={`${styles.botaoBase} ${styles.botaoVermelho} ${styles.botaoSair}`}
      onClick={sair}
    >
      Sair
    </button>
  </div>
)

}

export default Dashboard;
