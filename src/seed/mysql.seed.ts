import { faker } from "@faker-js/faker";
import { hashSync } from "bcrypt";
import { DataSource } from "typeorm";

export async function seedMysql(dataSource: DataSource, nums?: {
  client_num?: number,
  project_per_client_num?: number,
  vendor_num?: number
}) {
  console.log("Seeding MySQL Started");
  const row_cnt = (await dataSource.manager.query("SELECT * FROM clients")).length;
  if (row_cnt > 0) {
    console.log("Database Already Seeded");
    console.log("Skipping MySQL Seeding");
    return;
  }
  const client_num = nums?.client_num || 100;
  const project_per_client_num = nums?.project_per_client_num || 10;
  const vendor_num = nums?.vendor_num || 50;
  const clientArr = [];
  const projectArr = [];
  const serviceSet = new Set();
  const countrySet = new Set();

  for (let i = 0; i < client_num; i++) {
    const companyName = faker.company.name();
    const email = faker.internet.email();
    const password = hashSync("password", 10);
    const role = "ROLE_CLIENT";
    const result = await dataSource.manager.query("INSERT INTO clients(company_name, contact_email, password, role) VALUES(?, ?, ?, ?)",
      [companyName, email, password, role]);
    clientArr.push({
      id: result["insertId"],
      email,
      password,
      companyName,
      role
    });
  }

  await dataSource.manager.query("INSERT INTO clients(company_name, contact_email, password, role) VALUES(?, ?, ?, ?)",
    ["admin", "admin@gmail.com", hashSync("password", 10), "ROLE_ADMIN"]);
  await dataSource.manager.query("INSERT INTO clients(company_name, contact_email, password, role) VALUES(?, ?, ?, ?)",
    ["example", "example@gmail.com", hashSync("password", 10), "ROLE_CLIENT"]);

  for (let i = 0; i < client_num; i++) {
    for (let j = 0; j < project_per_client_num; j++) {
      const clientId = clientArr[i].id;
      const country = faker.location.country();
      const budget = faker.number.int({ max: 1000000 });
      const status = faker.number.int({ max: 1 }) ? "ACTIVE" : "IN_ACTIVE";
      const servicesNeeded = [];
      for (let k = 0; k < faker.number.int({ min: 0, max: 5 }); k++) {
        servicesNeeded.push(faker.commerce.product());
      }
      countrySet.add(country);
      servicesNeeded.forEach(service => serviceSet.add(service));
      const result = await dataSource.manager.query("INSERT INTO projects(client_id, country, budget, status) VALUES(?, ?, ?, ?)",
        [clientId, country, budget, status]);
      const id = result["insertId"];
      for (let k = 0; k < servicesNeeded.length; k++) {
        await dataSource.manager.query("INSERT INTO projects_services_needed(project_id, service) VALUES(?, ?)",
          [id, servicesNeeded[k]]);
      }
      projectArr.push({
        id,
        clientId,
        country,
        budget,
        status,
        servicesNeeded
      });

    }
  }

  const countryArr = [...countrySet];
  const serviceArr = [...serviceSet];
  for (let i = 0; i < vendor_num; i++) {
    const name = faker.person.fullName();
    const rating = faker.number.int({ min: 0, max: 100 });
    const responseSLA = faker.number.int({ min: 0, max: 50 });
    const result = await dataSource.manager.query("INSERT INTO vendors(name, rating, response_sla_hours, sla_expired) VALUES(?, ?, ?, ?)",
      [name, rating, responseSLA, false]);
    const id = result["insertId"];
    for (let j = 0; j < faker.number.int({ min: 0, max: 5 }); j++) {
      const randIdx = faker.number.int({ min: 0, max: countryArr.length });
      const randCountry = countryArr[randIdx];
      await dataSource.manager.query("INSERT INTO vendors_countries_supported(vendor_id, country) VALUES(?, ?)",
        [id, randCountry]);
    }
    for (let j = 0; j < faker.number.int({ min: 0, max: 5 }); j++) {
      const randIdx = faker.number.int({ min: 0, max: serviceArr.length });
      const randService = serviceArr[randIdx];
      await dataSource.manager.query("INSERT INTO vendors_services_offered(vendor_id, service) VALUES(?, ?)",
        [id, randService]);
    }



  }

  console.log("Seeding MySQL Ended");

};
