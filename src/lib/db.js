import mysql from "mysql2/promise";


  const dbConfig = {
    host: "localhost",
    user: "nextjs_user",
    password: "NextJs123!",
    database: "nextjs1",
    port:3306
  };

  const pool = mysql.createPool(dbConfig);

  export default pool;
