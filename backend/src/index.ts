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

    // Anexar avaliação calculada e quantidade de avaliações
    const result = trails.map((t: any) => {
      const { feedbacks, ...rest } = t;
      const ratings = feedbacks.map((f: { rating: number }) => f.rating);
      const avg = ratings.length > 0 ? ratings.reduce((a: number, b: number) => a + b, 0) / ratings.length : 0;
      return {
        ...rest,
        rating: Math.round(avg * 10) / 10,
        reviewCount: ratings.length,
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

// ---- Admin CRUD Endpoints ----
app.post('/parks', async (req, res) => {
  try {
    const park = await prisma.park.create({ data: req.body });
    res.json(park);
  } catch (err) { res.status(500).json({ error: 'Erro ao criar parque' }); }
});
app.put('/parks/:id', async (req, res) => {
  try {
    const park = await prisma.park.update({ where: { id: Number(req.params.id) }, data: req.body });
    res.json(park);
  } catch (err) { res.status(500).json({ error: 'Erro ao atualizar parque' }); }
});

app.post('/trails', async (req, res) => {
  try {
    const data = { ...req.body, parkId: req.body.parkId ? Number(req.body.parkId) : undefined, distance: req.body.distance ? Number(req.body.distance) : undefined, duration: req.body.duration ? Number(req.body.duration) : undefined, elevation: req.body.elevation ? Number(req.body.elevation) : undefined };
    const trail = await prisma.trail.create({ data });
    res.json(trail);
  } catch (err) { res.status(500).json({ error: 'Erro ao criar trilha' }); }
});
app.put('/trails/:id', async (req, res) => {
  try {
    const data = { ...req.body, parkId: req.body.parkId ? Number(req.body.parkId) : undefined, distance: req.body.distance ? Number(req.body.distance) : undefined, duration: req.body.duration ? Number(req.body.duration) : undefined, elevation: req.body.elevation ? Number(req.body.elevation) : undefined };
    const trail = await prisma.trail.update({ where: { id: Number(req.params.id) }, data });
    res.json(trail);
  } catch (err) { res.status(500).json({ error: 'Erro ao atualizar trilha' }); }
});

app.post('/events', async (req, res) => {
  try {
    const data = { ...req.body, trailId: req.body.trailId ? Number(req.body.trailId) : null, eventDate: req.body.eventDate ? new Date(req.body.eventDate) : new Date() };
    const event = await prisma.event.create({ data });
    res.json(event);
  } catch (err) { res.status(500).json({ error: 'Erro ao criar evento' }); }
});
app.put('/events/:id', async (req, res) => {
  try {
    const data = { ...req.body, trailId: req.body.trailId ? Number(req.body.trailId) : null, eventDate: req.body.eventDate ? new Date(req.body.eventDate) : undefined };
    const event = await prisma.event.update({ where: { id: Number(req.params.id) }, data });
    res.json(event);
  } catch (err) { res.status(500).json({ error: 'Erro ao atualizar evento' }); }
});

app.delete('/parks/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const trails = await prisma.trail.findMany({ where: { parkId: id } });
    await prisma.event.deleteMany({ where: { trailId: { in: trails.map(t => t.id) } } });
    await prisma.feedback.deleteMany({ where: { trailId: { in: trails.map(t => t.id) } } });
    await prisma.trail.deleteMany({ where: { parkId: id } });
    await prisma.park.delete({ where: { id } });
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: 'Erro' }); }
});

app.delete('/trails/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    await prisma.event.deleteMany({ where: { trailId: id } });
    await prisma.feedback.deleteMany({ where: { trailId: id } });
    await prisma.trail.delete({ where: { id } });
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: 'Erro' }); }
});

app.delete('/events/:id', async (req, res) => {
  try {
    await prisma.event.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: 'Erro' }); }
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
        userId: Number(userId),
        trailId: Number(req.params.id),
        rating: Number(rating),
        comments: comments || null
      }
    });

    res.json(feedback);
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

// ---- User Favorites & Feedbacks ----
app.get('/users/:id/favorites', async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: Number(req.params.id) },
      include: { favoriteTrails: { include: { park: { select: { name: true } } } } }
    });
    res.json(user?.favoriteTrails || []);
  } catch (err) { res.status(500).json({ error: 'Erro ao listar favoritos' }); }
});
app.post('/users/:id/favorites/:trailId', async (req, res) => {
  try {
    const user = await prisma.user.update({
      where: { id: Number(req.params.id) },
      data: { favoriteTrails: { connect: { id: Number(req.params.trailId) } } }
    });
    res.json(user);
  } catch (err) { res.status(500).json({ error: 'Erro ao favoritar' }); }
});
app.delete('/users/:id/favorites/:trailId', async (req, res) => {
  try {
    const user = await prisma.user.update({
      where: { id: Number(req.params.id) },
      data: { favoriteTrails: { disconnect: { id: Number(req.params.trailId) } } }
    });
    res.json(user);
  } catch (err) { res.status(500).json({ error: 'Erro ao desfavoritar' }); }
});
app.get('/users/:id/feedbacks', async (req, res) => {
  try {
    const feedbacks = await prisma.feedback.findMany({
      where: { userId: Number(req.params.id) },
      include: { trail: { select: { id: true, name: true, image: true, parkId: true } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json(feedbacks);
  } catch (err) { res.status(500).json({ error: 'Erro ao listar avaliações' }); }
});
