import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('Iniciando o Seed do Banco de Dados...');

    // 1. Parques de Teresópolis
    const parnaso = await prisma.park.upsert({
        where: { id: 1 },
        update: {
            description: 'Um dos parques nacionais mais famosos e antigos do Brasil, criado em 1939. Repleto de trilhas e cachoeiras incríveis, abriga o ponto culminante da Serra dos Órgãos.',
            location: 'Teresópolis, RJ',
            image: 'https://images.unsplash.com/photo-1623909246959-a3ca0fe58864?w=800',
            openingHours: 'Terça a Domingo: 8h - 17h',
            contactPhone: '(21) 2152-1100',
            contactEmail: 'parnaso@icmbio.gov.br',
        },
        create: {
            name: 'Parque Nacional da Serra dos Órgãos (PARNASO)',
            description: 'Um dos parques nacionais mais famosos e antigos do Brasil, criado em 1939. Repleto de trilhas e cachoeiras incríveis, abriga o ponto culminante da Serra dos Órgãos.',
            location: 'Teresópolis, RJ',
            image: 'https://images.unsplash.com/photo-1623909246959-a3ca0fe58864?w=800',
            openingHours: 'Terça a Domingo: 8h - 17h',
            contactPhone: '(21) 2152-1100',
            contactEmail: 'parnaso@icmbio.gov.br',
        },
    });

    const mptartaruga = await prisma.park.upsert({
        where: { id: 2 },
        update: {
            description: 'Parque municipal que abriga a famosa Pedra da Tartaruga e diversas trilhas leves e médias. Ótimo para famílias e iniciantes no mundo das trilhas.',
            location: 'Teresópolis, RJ',
            image: 'https://images.unsplash.com/photo-1659431241835-af54904e56a2?w=800',
            openingHours: 'Todos os dias: 8h - 17h',
            contactPhone: '(21) 2742-3352',
            contactEmail: 'parquemontanhas@teresopolis.rj.gov.br',
        },
        create: {
            name: 'Parque Natural Municipal Montanhas de Teresópolis',
            description: 'Parque municipal que abriga a famosa Pedra da Tartaruga e diversas trilhas leves e médias. Ótimo para famílias e iniciantes no mundo das trilhas.',
            location: 'Teresópolis, RJ',
            image: 'https://images.unsplash.com/photo-1659431241835-af54904e56a2?w=800',
            openingHours: 'Todos os dias: 8h - 17h',
            contactPhone: '(21) 2742-3352',
            contactEmail: 'parquemontanhas@teresopolis.rj.gov.br',
        },
    });

    console.log('Parques criados/verificados.');

    // 2. Trilhas de Teresópolis
    const trailsData = [
        {
            parkId: parnaso.id,
            name: 'Pedra do Sino (2.275m)',
            description: 'A trilha mais clássica de Teresópolis. São 11km de subida (cerca de 6 a 8 horas) com paisagens de tirar o fôlego da Baía de Guanabara no topo. É o ponto mais alto do Parque.',
            difficulty: 'difícil',
            distance: 11.0,
            duration: 480,
            elevation: 1300,
            image: 'https://images.unsplash.com/photo-1604766038176-736d6d72d652?w=800',
            isOperational: true,
        },
        {
            parkId: parnaso.id,
            name: 'Dedo de Deus (1.692m)',
            description: 'Símbolo máximo do alpinismo brasileiro. O Dedo de Deus não é uma simples trilha, é uma escalada em rocha desafiadora que exige guia e equipamento profissional.',
            difficulty: 'difícil',
            distance: 4.0,
            duration: 360,
            elevation: 900,
            image: 'https://images.unsplash.com/photo-1768224703190-6f3f0410c9ec?w=800',
            isOperational: true,
        },
        {
            parkId: mptartaruga.id,
            name: 'Pedra da Tartaruga',
            description: 'Trilha leve com tempo aproximado de 1 a 2 horas (ida e volta). Formação rochosa muito procurada para rapel e atividades em família. Vista linda da Serra dos Órgãos.',
            difficulty: 'fácil',
            distance: 2.5,
            duration: 120,
            elevation: 150,
            image: 'https://images.unsplash.com/photo-1659431241835-af54904e56a2?w=800',
            isOperational: true,
        },
        {
            parkId: parnaso.id,
            name: 'Travessia Petrópolis-Teresópolis',
            description: 'Considerada a travessia de montanha mais bonita do Brasil. São 30km percorridos em 3 dias, passando por acampamentos nos Castelos do Açu e na Pedra do Sino.',
            difficulty: 'difícil',
            distance: 30.0,
            duration: 2880,
            elevation: 2100,
            image: 'https://images.unsplash.com/photo-1603475429038-44361bcde123?w=800',
            isOperational: true,
        },
        {
            parkId: parnaso.id,
            name: 'Trilha Suspensa',
            description: 'Perfeita para crianças e cadeirantes. Trilha suspensa de madeira a alguns metros do solo que passa por dentro da Mata Atlântica até chegar próximo à Cachoeira.',
            difficulty: 'fácil',
            distance: 1.3,
            duration: 45,
            elevation: 30,
            image: 'https://images.unsplash.com/photo-1622454742405-3a1be7a7b330?w=800',
            isOperational: true,
        },
        {
            parkId: parnaso.id,
            name: 'Agulha do Diabo',
            description: 'Uma das escaladas mais cênicas do mundo. Faz parte do roteiro de alta montanha do PARNASO. Extremamente difícil e reservada para montanhistas experientes.',
            difficulty: 'difícil',
            distance: 8.0,
            duration: 600,
            elevation: 1200,
            image: 'https://images.unsplash.com/photo-1604766038176-736d6d72d652?w=800',
            isOperational: true,
        },
        {
            parkId: parnaso.id,
            name: 'Mirante do Cartão Postal',
            description: 'Trilha de nível moderado (aprox. 2 horas de subida íngreme) com uma das melhores vistas frontais do contorno do Dedo de Deus e região de Guapimirim.',
            difficulty: 'moderada',
            distance: 4.5,
            duration: 180,
            elevation: 450,
            image: 'https://images.unsplash.com/photo-1603475429038-44361bcde123?w=800',
            isOperational: true,
        },
    ];

    for (const t of trailsData) {
        const existing = await prisma.trail.findFirst({ where: { name: t.name } });
        if (!existing) {
            await prisma.trail.create({ data: t });
            console.log(`Trilha adicionada: ${t.name}`);
        } else {
            await prisma.trail.update({
                where: { id: existing.id },
                data: {
                    difficulty: t.difficulty,
                    distance: t.distance,
                    duration: t.duration,
                    elevation: t.elevation,
                    image: t.image,
                    description: t.description,
                },
            });
            console.log(`Trilha atualizada: ${t.name}`);
        }
    }

    // 3. Eventos
    const allTrails = await prisma.trail.findMany();
    const getTrailId = (name: string) => allTrails.find((t: any) => t.name.includes(name))?.id;

    const eventsData = [
        {
            trailId: getTrailId('Pedra do Sino'),
            title: 'Manutenção da Trilha',
            description: 'Trecho entre o abrigo 2 e a base do Sino estará fechado para manutenção das escadas metálicas.',
            type: 'manutenção',
            eventDate: new Date('2026-05-15'),
        },
        {
            trailId: getTrailId('Travessia'),
            title: 'Expedição Guiada - Travessia',
            description: 'Travessia guiada de 3 dias com guia profissional. Inclui pernoite nos abrigos e refeições. Vagas limitadas a 12 pessoas.',
            type: 'grupo de caminhada',
            eventDate: new Date('2026-05-10'),
        },
        {
            trailId: getTrailId('Suspensa'),
            title: 'Dia da Mata Atlântica no PARNASO',
            description: 'Evento especial com atividades educativas, plantio de mudas nativas e caminhada guiada pela Trilha Suspensa.',
            type: 'evento especial',
            eventDate: new Date('2026-05-27'),
        },
        {
            trailId: getTrailId('Mirante'),
            title: 'Alerta de Chuvas Fortes',
            description: 'Previsão de chuvas intensas na região. Recomenda-se evitar trilhas de maior altitude nos próximos dias.',
            type: 'alerta',
            eventDate: new Date('2026-04-12'),
        },
        {
            trailId: getTrailId('Pedra do Sino'),
            title: 'Grupo de Caminhada - Nascer do Sol',
            description: 'Caminhada noturna em grupo para assistir o nascer do sol no topo da Pedra do Sino. Saída às 2h da manhã.',
            type: 'grupo de caminhada',
            eventDate: new Date('2026-06-20'),
        },
    ];

    // Limpar eventos antigos e recriar
    await prisma.event.deleteMany();
    for (const e of eventsData) {
        if (e.trailId) {
            await prisma.event.create({ data: e as any });
            console.log(`Evento adicionado: ${e.title}`);
        }
    }

    // 4. Usuários: Admin + Teste + Feedbacks
    const adminUser = await prisma.user.upsert({
        where: { email: 'admin' },
        update: { role: 'ADMIN' },
        create: {
            name: 'Administrador',
            email: 'admin',
            passwordHash: 'admin',
            role: 'ADMIN',
        },
    });

    const testUser = await prisma.user.upsert({
        where: { email: 'teste@exemplo.com' },
        update: {},
        create: {
            name: 'Usuário Teste',
            email: 'teste@exemplo.com',
            passwordHash: 'senha123',
        },
    });

    const feedbacksData = [
        { trailName: 'Pedra do Sino', rating: 5, comments: 'Trilha incrível! A vista do topo é de tirar o fôlego. Vale cada minuto da subida.' },
        { trailName: 'Tartaruga', rating: 4, comments: 'Perfeita para famílias. Levei meus filhos e eles adoraram! Trilha bem sinalizada.' },
        { trailName: 'Travessia', rating: 5, comments: 'A experiência mais marcante que já tive. 3 dias de paisagens surreais.' },
        { trailName: 'Suspensa', rating: 4, comments: 'Muito boa para quem não pode andar em terreno irregular. Acessível e bonita.' },
    ];

    for (const f of feedbacksData) {
        const trail = allTrails.find((t: any) => t.name.includes(f.trailName));
        if (trail) {
            const exists = await prisma.feedback.findFirst({ where: { trailId: trail.id, userId: testUser.id } });
            if (!exists) {
                await prisma.feedback.create({
                    data: { trailId: trail.id, userId: testUser.id, rating: f.rating, comments: f.comments },
                });
                console.log(`Feedback adicionado para: ${trail.name}`);
            }
        }
    }

    console.log('Seed Finalizado com Sucesso!');
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
