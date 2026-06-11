"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// ── imports ──
const fastify_1 = __importDefault(require("fastify"));
const better_sqlite3_1 = __importDefault(require("better-sqlite3"));
const cors_1 = __importDefault(require("@fastify/cors"));
// ── connexion à la base de données ──
const db = (0, better_sqlite3_1.default)("./database/db.sqlite");
// ── création de la table si elle n'existe pas ──
db.exec(`
    CREATE TABLE IF NOT EXISTS etudiants (
        id      INTEGER PRIMARY KEY AUTOINCREMENT,
        nom     TEXT NOT NULL,
        email   TEXT NOT NULL,
        filiere TEXT NOT NULL,
        note    REAL NOT NULL
    )

`);
// ── création du serveur Fastify ──
const fastify = (0, fastify_1.default)();
// ── active le CORS pour que le HTML puisse appeler l'API ──
fastify.register(cors_1.default, {
    origin: "*",
    methods: ["GET", "POST", "DELETE", "PUT"]
});
// ── ROUTE GET /etudiants → retourne tous les étudiants ──
fastify.get("/etudiants", (request, reply) => {
    const query = db.prepare("SELECT * FROM etudiants");
    const etudiants = query.all();
    reply.send(etudiants);
});
// ── ROUTE POST /etudiants → ajoute un étudiant ──
fastify.post("/etudiants", (request, reply) => {
    const { nom, email, filiere, note } = request.body;
    // vérifie que les champs ne sont pas vides
    if (!nom || !email || !filiere || !note) {
        reply.code(400).send({ erreur: "Champs manquants" });
        return;
    }
    // insère dans la base
    const query = db.prepare("INSERT INTO etudiants (nom, email, filiere, note) VALUES (?, ?, ?, ?)");
    const result = query.run(nom, email, filiere, note);
    // retourne l'étudiant créé
    reply.code(201).send({
        id: result.lastInsertRowid,
        nom,
        email,
        filiere,
        note
    });
});
// ── ROUTE DELETE /etudiants/:id → supprime un étudiant ──
fastify.delete("/etudiants/:id", (request, reply) => {
    const { id } = request.params;
    const query = db.prepare("DELETE FROM etudiants WHERE id = ?");
    query.run(id);
    reply.code(200).send({ message: "Étudiant supprimé" });
});
// ── démarre le serveur sur le port 3000 ──
fastify.listen({ port: 3000 }, (err) => {
    if (err) {
        console.error(err);
        process.exit(1);
    }
    console.log("Serveur démarré sur http://localhost:3000");
});
