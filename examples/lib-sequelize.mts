/// <reference types="emscripten" />
import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";
import { Sequelize, DataTypes } from "sequelize";
import { wrapSequelizeInstance } from "@fjell/lib-sequelize";

// Start a temporary PostgreSQL engine with no files and one local connection.
const memory = await PGlite.create("memory://");
const host = "127.0.0.1";
const server = new PGLiteSocketServer({ db: memory, host, port: 0 });
try {
  await server.start();
  const [address, assigned] = server.getServerConn().split(":");
  const port = Number(assigned);
  assert.equal(address, host);
  assert.ok(Number.isInteger(port) && port > 0 && port <= 65535);
  const db = new Sequelize({
    dialect: "postgres",
    host,
    port,
    database: "postgres",
    username: "postgres",
    logging: false,
    pool: { max: 1, min: 0 },
  });
  try {
    const Player = db.define(
      "Player",
      {
        id: { type: DataTypes.INTEGER, primaryKey: true },
        shirt: { type: DataTypes.INTEGER, allowNull: false },
      },
      { timestamps: false },
    );
    await Player.sync();
    const row = await Player.create({ id: 0, shirt: 7 });
    // A wrapped row cannot save around an application’s Fjell hooks.
    const guarded = wrapSequelizeInstance(row, {
      itemType: "player",
      hasHooks: true,
    });
    guarded.set("shirt", 99);
    await assert.rejects(guarded.save(), /Direct save\(\) call blocked/);
    assert.equal((await Player.findByPk(0))?.get("shirt"), 7);
    const stop = new Error("roll back the rehearsal");
    await assert.rejects(
      db.transaction(async (transaction) => {
        await Player.update({ shirt: 12 }, { where: { id: 0 }, transaction });
        assert.equal((await Player.findByPk(0, { transaction }))?.get("shirt"), 12);
        throw stop;
      }),
      (e) => e === stop,
    );
    assert.equal((await Player.findByPk(0))?.get("shirt"), 7);
    console.log("The direct save was blocked. PGlite restored shirt 7 on rollback.");
  } finally {
    await db.close();
  }
} finally {
  try {
    await server.stop();
  } finally {
    await memory.close();
  }
}
