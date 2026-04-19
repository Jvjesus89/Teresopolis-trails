import { Trail, Park, Review, Event } from '../types';

export const parks: Park[] = [
    {
        id: 'p1',
        name: 'Parque Nacional da Serra dos Órgãos (PARNASO)',
        description: 'Um dos parques nacionais mais famosos e antigos do Brasil, criado em 1939. Repleto de trilhas e cachoeiras incríveis, abriga o ponto culminante da Serra dos Órgãos.',
        openingHours: 'Terça a Domingo: 8h - 17h',
        location: 'Teresópolis, RJ',
        image: 'https://images.unsplash.com/photo-1623909246959-a3ca0fe58864?w=800',
        contactPhone: '(21) 2152-1100',
        contactEmail: 'parnaso@icmbio.gov.br'
    },
    {
        id: 'p2',
        name: 'Parque Natural Municipal Montanhas de Teresópolis',
        description: 'Parque municipal que abriga a famosa Pedra da Tartaruga e diversas trilhas leves e médias. Ótimo para famílias e iniciantes no mundo das trilhas.',
        openingHours: 'Todos os dias: 8h - 17h',
        location: 'Teresópolis, RJ',
        image: 'https://images.unsplash.com/photo-1659431241835-af54904e56a2?w=800',
        contactPhone: '(21) 2742-3352',
        contactEmail: 'parquemontanhas@teresopolis.rj.gov.br'
    }
];

export const trails: Trail[] = [
    {
        id: 't1',
        name: 'Pedra do Sino (2.275m)',
        parkId: 'p1',
        difficulty: 'difícil',
        distance: 11.0,
        duration: 480,
        elevation: 1300,
        description: 'A trilha mais clássica de Teresópolis. São 11km de subida (cerca de 6 a 8 horas) com paisagens de tirar o fôlego da Baía de Guanabara no topo. É o ponto mais alto do Parque.',
        image: 'https://images.unsplash.com/photo-1604766038176-736d6d72d652?w=800',
        rating: 4.8,
        reviewCount: 89
    },
    {
        id: 't2',
        name: 'Dedo de Deus (1.692m)',
        parkId: 'p1',
        difficulty: 'difícil',
        distance: 4.0,
        duration: 360,
        elevation: 900,
        description: 'Símbolo máximo do alpinismo brasileiro. O Dedo de Deus não é uma simples trilha, é uma escalada em rocha desafiadora que exige guia e equipamento profissional.',
        image: 'https://images.unsplash.com/photo-1768224703190-6f3f0410c9ec?w=800',
        rating: 4.9,
        reviewCount: 43
    },
    {
        id: 't3',
        name: 'Pedra da Tartaruga',
        parkId: 'p2',
        difficulty: 'fácil',
        distance: 2.5,
        duration: 120,
        elevation: 150,
        description: 'Trilha leve com tempo aproximado de 1 a 2 horas (ida e volta). Formação rochosa muito procurada para rapel e atividades em família. Vista linda da Serra dos Órgãos.',
        image: 'https://images.unsplash.com/photo-1659431241835-af54904e56a2?w=800',
        rating: 4.2,
        reviewCount: 215
    },
    {
        id: 't4',
        name: 'Travessia Petrópolis-Teresópolis',
        parkId: 'p1',
        difficulty: 'difícil',
        distance: 30.0,
        duration: 2880,
        elevation: 2100,
        description: 'Considerada a travessia de montanha mais bonita do Brasil. São 30km percorridos em 3 dias, passando por acampamentos nos Castelos do Açu e na Pedra do Sino.',
        image: 'https://images.unsplash.com/photo-1603475429038-44361bcde123?w=800',
        rating: 4.9,
        reviewCount: 52
    },
    {
        id: 't5',
        name: 'Trilha Suspensa',
        parkId: 'p1',
        difficulty: 'fácil',
        distance: 1.3,
        duration: 45,
        elevation: 30,
        description: 'Perfeita para crianças e cadeirantes. Trilha suspensa de madeira a alguns metros do solo que passa por dentro da Mata Atlântica até chegar próximo à Cachoeira.',
        image: 'https://images.unsplash.com/photo-1622454742405-3a1be7a7b330?w=800',
        rating: 4.3,
        reviewCount: 178
    },
    {
        id: 't6',
        name: 'Agulha do Diabo',
        parkId: 'p1',
        difficulty: 'difícil',
        distance: 8.0,
        duration: 600,
        elevation: 1200,
        description: 'Uma das escaladas mais cênicas do mundo. Faz parte do roteiro de alta montanha do PARNASO. Extremamente difícil e reservada para montanhistas experientes.',
        image: 'https://images.unsplash.com/photo-1604766038176-736d6d72d652?w=800',
        rating: 4.7,
        reviewCount: 28
    },
    {
        id: 't7',
        name: 'Mirante do Cartão Postal',
        parkId: 'p1',
        difficulty: 'moderada',
        distance: 4.5,
        duration: 180,
        elevation: 450,
        description: 'Trilha de nível moderado (aprox. 2 horas de subida íngreme) com uma das melhores vistas frontais do contorno do Dedo de Deus e região de Guapimirim.',
        image: 'https://images.unsplash.com/photo-1603475429038-44361bcde123?w=800',
        rating: 4.5,
        reviewCount: 134
    },
];

export const reviews: Review[] = [
    {
        id: 'r1',
        trailId: 't1',
        userId: 'u1',
        userName: 'Ana Silva',
        rating: 5,
        comment: 'Trilha incrível! A vista do topo é de tirar o fôlego. Vale cada minuto da subida.',
        date: '2026-03-15'
    },
    {
        id: 'r2',
        trailId: 't3',
        userId: 'u2',
        userName: 'Carlos Mendes',
        rating: 4,
        comment: 'Perfeita para famílias. Levei meus filhos e eles adoraram! Trilha bem sinalizada.',
        date: '2026-03-20'
    },
    {
        id: 'r3',
        trailId: 't4',
        userId: 'u3',
        userName: 'Maria Costa',
        rating: 5,
        comment: 'A experiência mais marcante que já tive. 3 dias de paisagens surreais na Serra dos Órgãos.',
        date: '2026-03-10'
    },
    {
        id: 'r4',
        trailId: 't5',
        userId: 'u4',
        userName: 'João Santos',
        rating: 4,
        comment: 'Muito boa para quem não pode andar em terreno irregular. Acessível e bonita.',
        date: '2026-04-01'
    }
];

export const events: Event[] = [
    {
        id: 'e1',
        trailId: 't1',
        title: 'Manutenção da Trilha',
        description: 'Trecho entre o abrigo 2 e a base do Sino estará fechado para manutenção das escadas metálicas.',
        date: '2026-05-15',
        type: 'manutenção'
    },
    {
        id: 'e2',
        trailId: 't4',
        title: 'Expedição Guiada - Travessia',
        description: 'Travessia guiada de 3 dias com guia profissional. Inclui pernoite nos abrigos e refeições. Vagas limitadas a 12 pessoas.',
        date: '2026-05-10',
        type: 'grupo de caminhada'
    },
    {
        id: 'e3',
        trailId: 't5',
        title: 'Dia da Mata Atlântica no PARNASO',
        description: 'Evento especial com atividades educativas, plantio de mudas nativas e caminhada guiada pela Trilha Suspensa.',
        date: '2026-05-27',
        type: 'evento especial'
    },
    {
        id: 'e4',
        trailId: 't7',
        title: 'Alerta de Chuvas Fortes',
        description: 'Previsão de chuvas intensas na região. Recomenda-se evitar trilhas de maior altitude nos próximos dias.',
        date: '2026-04-12',
        type: 'alerta'
    },
    {
        id: 'e5',
        trailId: 't1',
        title: 'Grupo de Caminhada - Nascer do Sol',
        description: 'Caminhada noturna em grupo para assistir o nascer do sol no topo da Pedra do Sino. Saída às 2h da manhã.',
        date: '2026-06-20',
        type: 'grupo de caminhada'
    }
];
