import database from "./database";

async function testConnection() {
  try {
    const connection = await database.getConnection();
    const [rows] = await connection.query("SELECT DATABASE() AS database_name, VERSION() AS mysql_version");

    console.log("Connexion MySQL réussie !");
    console.log(rows);

    connection.release();
  } catch (error) {
    console.error("Échec de la connexion MySQL :", error);
    process.exitCode = 1;
  } finally {
    await database.end();
  }
}

testConnection();
