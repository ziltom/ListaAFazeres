#  Minha Lista de Tarefas Fullstack

Um aplicativo completo de gerenciamento de tarefas com sistema de usuários, autenticação e sistema de pontos por indicação.

##  Funcionalidades
- **Autenticação**: Login e Cadastro com validação de senha.
- **Gestão de Tarefas**: Criar, listar, concluir e excluir tarefas.
- **Sistema de Indicação**: Ganhe pontos ao convidar amigos via link único.

##  Tecnologias
- **Frontend**: React.js (Vite), React Router Dom, CSS Modules.
- **Backend**: Node.js, Express, MySQL (mysql2/promise).

## 🗄️ Banco de Dados (SQL)
```sql
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    senha VARCHAR(255),
    pontos INT DEFAULT 0,
    link VARCHAR(255),
    indicaId INT,
    FOREIGN KEY (indicaId) REFERENCES usuarios(id)
);

CREATE TABLE tarefas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    texto VARCHAR(255),
    concluida BOOLEAN DEFAULT FALSE,
    usuario_id INT,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);