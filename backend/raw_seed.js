const { Client } = require('pg');

async function seed() {
    console.log("Iniciando Seed Raw no Banco de Dados...");
    const client = new Client({
        connectionString: 'postgresql://admin:adminpassword@localhost:5433/teresopolis_trails?schema=public'
    });

    await client.connect();

    try {
        // Criar Parques
        await client.query(`
            INSERT INTO "Park" (id, name, description, "createdAt", "updatedAt") 
            VALUES (1, 'Parque Nacional da Serra dos Órgãos (PARNASO)', 'Principal parque da região, com as trilhas mais famosas.', NOW(), NOW())
            ON CONFLICT (id) DO NOTHING;
        `);

        await client.query(`
            INSERT INTO "Park" (id, name, description, "createdAt", "updatedAt") 
            VALUES (2, 'Parque Natural Municipal Montanhas de Teresópolis', 'Parque maravilhoso localizado em Santa Rita.', NOW(), NOW())
            ON CONFLICT (id) DO NOTHING;
        `);

        const trails = [
            { parkId: 1, name: 'Pedra do Sino (2.275m)', description: 'A trilha mais clássica. 11km de subida.', isOperational: true },
            { parkId: 1, name: 'Dedo de Deus (1.692m)', description: 'Símbolo máximo do alpinismo. Face Leste.', isOperational: true },
            { parkId: 2, name: 'Pedra da Tartaruga', description: 'Trilha leve e ótima para família, tempo aproximado de 1h.', isOperational: true },
            { parkId: 1, name: 'Travessia Petrópolis-Teresópolis', description: 'A travessia de montanha mais bonita do Brasil (3 dias).', isOperational: true },
            { parkId: 1, name: 'Trilha Suspensa', description: 'Trilha acessível de madeira, ótima para cadeirantes.', isOperational: true },
        ];

        for (const t of trails) {
            await client.query(`
                INSERT INTO "Trail" ("parkId", name, description, "isOperational", "createdAt", "updatedAt")
                SELECT $1, $2, $3, $4, NOW(), NOW()
                WHERE NOT EXISTS (SELECT 1 FROM "Trail" WHERE name = $2);
            `, [t.parkId, t.name, t.description, t.isOperational]);
        }

        console.log("-> Seed Concluído com Sucesso!");
    } catch (e) {
        console.error("Erro no seed:", e.message);
    } finally {
        await client.end();
    }
}

seed();
