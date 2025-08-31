import { DataSource } from "typeorm";
import mongoose from "mongoose";
import { faker } from "@faker-js/faker";
import { hashSync } from "bcrypt";
async function main() {
  console.log(process.env.MYSQL_HOST);
  console.log(typeof (process.env.MYSQL_PORT));
  console.log(process.env.MYSQL_USER);
  console.log(process.env.MYSQL_PASSWORD);
  console.log(process.env.MYSQL_DB);
  const dataSource = new DataSource({
    type: "mysql",
    host: "127.0.0.1",
    port: 3306,
    username: "root",
    password: "root",
    database: "expanders",
    synchronize: true,
    logging: true
  });
  // mongoose.connect(`mongodb://${process.env.MONGO_HOST}/${process.env.MONGO_DB}`);

  const client_num = 100;
  const project_per_client_num = 10;
  const vendor_num = 50;
  const clientArr = [];
  const projectArr = [];
  const vendorArr = [];
  const serviceArr = [];

  for (let i = 0; i < client_num; i++) {
    const companyName = faker.company.name();
    const email = faker.internet.email();
    const password = hashSync("password", 10);
    const role = "ROLE_CLIENT";
    const result = await dataSource.manager.query("INSERT INTO clients VALUES(?, ?, ?, ?) RETURNING id",
      [companyName, email, password, role]);
    console.log(result);
    clientArr.push({
      id: result[0].id,
      email,
      password,
      companyName,
      role
    });
  }

}
main();
