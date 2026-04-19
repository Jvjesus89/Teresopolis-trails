import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// ---- Trails ----
app.get('/trails', async (req, res) => {
  try {
    const trails = await prisma.trail.findMany({
      include: {
        park: true,
        feedbacks: { select: { rating: true } },
      },
    });

    // Attach computed rating & reviewCount
    const result = trails.map(t => {
      const ratings = t.feedbacks.map(f => f.rating);
      const avg = ratings.length > 0 ? ratings.reduce((a, b) => a + b, 0) / ratings.length : 0;
      return {
        ...t,
        rating: Math.round(avg * 10) / 10,
        reviewCount: ratings.length,
        feedbacks: undefined, // remove raw feedbacks from response
      };
    });

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar trilhas' });
  }
});

app.get('/trails/:id', async (req, res) => {
  try {
    const trail = await prisma.trail.findUnique({
      where: { id: Number(req.params.id) },
      include: {
        park: true,
        feedbacks: { include: { user: { select: { id: true, name: true } } } },
        events: true,
      },
    });
    if (!trail) return res.status(404).json({ error: 'Trilha não encontrada' });
    res.json(trail);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar trilha' });
  }
});

// ---- Parks ----
app.get('/parks', async (req, res) => {
  try {
    const parks = await prisma.park.findMany({
      include: { trails: { select: { id: true, name: true } } },
    });
    res.json(parks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar parques' });
  }
});

app.get('/parks/:id', async (req, res) => {
  try {
    const park = await prisma.park.findUnique({
      where: { id: Number(req.params.id) },
      include: {
        trails: {
          include: { feedbacks: { select: { rating: true } } },
        },
      },
    });
    if (!park) return res.status(404).json({ error: 'Parque não encontrado' });
    res.json(park);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar parque' });
  }
});

// ---- Events ----
app.get('/events', async (req, res) => {
  try {
    const events = await prisma.event.findMany({
      include: { trail: { select: { id: true, name: true, parkId: true } } },
      orderBy: { eventDate: 'asc' },
    });
    res.json(events);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar eventos' });
  }
});

// ---- Feedbacks ----
app.get('/trails/:id/feedbacks', async (req, res) => {
  try {
    const feedbacks = await prisma.feedback.findMany({
      where: { trailId: Number(req.params.id) },
      include: { user: { select: { id: true, name: true } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json(feedbacks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar feedbacks' });
  }
});

app.post('/trails/:id/feedbacks', async (req, res) => {
  try {
    const { userId, rating, comments } = req.body;
    const feedback = await prisma.feedback.create({
      data: {
        trailId: Number(req.params.id),
        userId: Number(userId),
        rating: Number(rating),
        comments,
      },
    });
    res.status(201).json(feedback);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar feedback' });
  }
});

// ---- Seed endpoint (mantido para facilitar) ----
app.post('/seed', async (req, res) => {
  try {
    // Redireciona para o seed.ts — em produção remover
    res.json({ message: 'Use: npx prisma db seed' });
  } catch (err) {
    res.status(500).json({ error: 'Falha no seed' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Backend rodando na porta ${PORT}`);
});

app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({
      where: { email },
    });
    if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });
    if (user.passwordHash !== password) return res.status(401).json({ error: 'Senha incorreta' });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao fazer login' });
  }
});

app.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existing = await prisma.user.findUnique({
      where: { email },
    });
    if (existing) return res.status(400).json({ error: 'Email já cadastrado' });

    // Simplificando o MVP sem bcrypt
    const user = await prisma.user.create({
      data: { name, email, passwordHash: password },
    });
    res.status(201).json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar conta' });
  }
});
