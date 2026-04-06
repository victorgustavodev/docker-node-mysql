const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "db", // 👈 nome do serviço no docker-compose
  user: "root",
  password: "root",
  database: "testdb",
});

connection.connect((err) => {
  if (err) {
    console.log("Erro ao conectar:", err);
    return;
  }

  console.log("Conectado ao MySQL!");

  // Criar tabela
  connection.query(
    "CREATE TABLE IF NOT EXISTS users (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(255))",
    (err) => {
      if (err) throw err;

      console.log("Tabela criada!");

      // Inserir dado
      connection.query(
        "INSERT INTO users (name) VALUES ('Victor')",
        (err) => {
          if (err) throw err;

          console.log("Dados inseridos!");

          // Buscar dados
          connection.query("SELECT * FROM users", (err, results) => {
            if (err) throw err;

            console.log("Resultado:", results);
            connection.end();
          });
        }
      );
    }
  );
});