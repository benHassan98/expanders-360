import { faker } from "@faker-js/faker";
import { Connection } from "mongoose";
import { DataSource } from "typeorm";

export async function seedMongo(dataSource: DataSource, mongooseConnection: Connection, doc_num: number = 10) {
  const collection = process.env.MONGO_COLLECTION ?? "researches";
  console.log("Seeding Mongo Started");
  const row_cnt = (await mongooseConnection.collection(collection).countDocuments());
  if (row_cnt > 0) {
    console.log("Database Already Seeded");
    console.log("Skipping Mongo Seeding");
    return;
  }
  const projectIdArr = (await dataSource.manager.query("SELECT id FROM projects")) as any[];
  console.log(projectIdArr);
  for (let i = 0; i < projectIdArr.length; i++) {
    for (let j = 0; j < doc_num; j++) {
      const projectId = projectIdArr[i].id;
      const title = faker.book.title();
      const content = faker.lorem.lines();
      const tags = [];
      for (let k = 0; k < faker.number.int({ min: 1, max: 5 }); k++) {
        tags.push(faker.book.genre());
      }

      await mongooseConnection.collection(collection).insertOne({
        projectId,
        title,
        content,
        tags
      });

    }
  }

  console.log("Seeding Mongo Ended");
}
