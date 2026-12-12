const express = require('express');
const cors = require('cors');
const { z } = require('zod');

const app = express();
const PORT = process.env.PORT || 3000;

// 1. Middlewares obrigatórios
app.use(cors());
app.use(express.json());

// 2. Esquemas de validação com Zod
const clienteSchema = z.object({
  nome: z.string({ required_error: 'O nome é obrigatório.' })
    .trim()
    .min(3, 'O nome deve ter pelo menos 3 caracteres.'),
  telefone: z.string({ required_error: 'O telefone é obrigatório.' })
    .trim()
    .min(10, 'Informe um telefone válido com DDD (mínimo 10 dígitos).'),
  email: z.string()
    .email('Formato de e-mail inválido.')
    .optional()
    .or(z.literal('')),
  consentimento: z.boolean().default(true),
  status: z.enum(['ativo', 'inativo']).default('ativo'),
});

const procedimentoSchema = z.object({
  nome: z.string({ required_error: 'O nome do procedimento é obrigatório.' })
    .trim()
    .min(3, 'O nome do procedimento deve ter pelo menos 3 caracteres.'),
  categoria: z.enum(['Facial', 'Corporal', 'Laser', 'Massagem'], {
    errorMap: () => ({ message: 'Categoria deve ser: Facial, Corporal, Laser ou Massagem.' }),
  }),
  duracao: z.number({ required_error: 'A duração é obrigatória.' })
    .int('A duração deve ser um número inteiro em minutos.')
    .positive('A duração deve ser maior que zero.'),
  preco: z.number({ required_error: 'O preço é obrigatório.' })
    .positive('O preço deve ser um valor positivo.'),
  cuidados: z.string().optional().default(''),
});

// 3. Banco de dados em memória (espelhando os dados iniciais do Lumi Glow)
let clientes = [
  {
    id: 1,
    nome: 'Maria Silva',
    telefone: '(11) 90000-0001',
    email: 'maria.silva@email.com',
    consentimento: true,
    status: 'ativo',
  },
  {
    id: 2,
    nome: 'Ana Oliveira',
    telefone: '(11) 90000-0002',
    email: 'ana.oliveira@email.com',
    consentimento: true,
    status: 'ativo',
  },
  {
    id: 3,
    nome: 'Carla Souza',
    telefone: '(11) 90000-0003',
    email: '',
    consentimento: false,
    status: 'inativo',
  },
];
let proximoClienteId = 4;

let procedimentos = [
  {
    id: 1,
    nome: 'Limpeza de Pele Master',
    categoria: 'Facial',
    duracao: 90,
    preco: 180,
    cuidados: 'Evite sol e maquiagem por 24h e use protetor solar.',
  },
  {
    id: 2,
    nome: 'Depilação a Laser',
    categoria: 'Laser',
    duracao: 30,
    preco: 150,
    cuidados: 'Evite sol e calor na área por 48h e use protetor solar.',
  },
  {
    id: 3,
    nome: 'Drenagem Linfática',
    categoria: 'Corporal',
    duracao: 60,
    preco: 100,
    cuidados: 'Beba bastante água nas próximas horas.',
  },
];
let proximoProcedimentoId = 4;

// Rota raiz de verificação da API
app.get('/', (req, res) => {
  res.status(200).json({
    sistema: 'API RESTful Lumi Glow',
    status: 'Online',
    endpoints: ['/api/clientes', '/api/procedimentos'],
  });
});

// ============================================================================
// ROTAS DE CLIENTES (/api/clientes)
// ============================================================================

// GET (Listagem Geral + Filtro opcional via req.query: ?status=ativo&nome=maria)
app.get('/api/clientes', (req, res) => {
  const { status, nome } = req.query;
  let resultado = [...clientes];

  if (status) {
    resultado = resultado.filter(
      (c) => c.status.toLowerCase() === String(status).toLowerCase()
    );
  }

  if (nome) {
    const termo = String(nome).toLowerCase();
    resultado = resultado.filter((c) => c.nome.toLowerCase().includes(termo));
  }

  return res.status(200).json(resultado);
});

// GET por ID (req.params)
app.get('/api/clientes/:id', (req, res) => {
  const id = Number(req.params.id);
  const cliente = clientes.find((c) => c.id === id);

  if (!cliente) {
    return res.status(404).json({ erro: 'Cliente não encontrado.' });
  }

  return res.status(200).json(cliente);
});

// POST (Criação com validação Zod + Regra de negócio)
app.post('/api/clientes', (req, res) => {
  const validacao = clienteSchema.safeParse(req.body);

  if (!validacao.success) {
    return res.status(400).json({
      erro: 'Dados inválidos na requisição.',
      detalhes: validacao.error.flatten().fieldErrors,
    });
  }

  // Regra de negócio: impedir telefone duplicado
  const telNormalizado = validacao.data.telefone.replace(/\D/g, '');
  const duplicado = clientes.find(
    (c) => c.telefone.replace(/\D/g, '') === telNormalizado
  );
  if (duplicado) {
    return res.status(400).json({
      erro: `Este telefone já está cadastrado para ${duplicado.nome}.`,
    });
  }

  const novoCliente = {
    id: proximoClienteId++,
    ...validacao.data,
  };

  clientes.push(novoCliente);
  return res.status(201).json(novoCliente);
});

// PUT (Atualização completa por ID com validação Zod)
app.put('/api/clientes/:id', (req, res) => {
  const id = Number(req.params.id);
  const indice = clientes.findIndex((c) => c.id === id);

  if (indice === -1) {
    return res.status(404).json({ erro: 'Cliente não encontrado.' });
  }

  const validacao = clienteSchema.safeParse(req.body);
  if (!validacao.success) {
    return res.status(400).json({
      erro: 'Dados inválidos para atualização.',
      detalhes: validacao.error.flatten().fieldErrors,
    });
  }

  clientes[indice] = { id, ...validacao.data };
  return res.status(200).json(clientes[indice]);
});

// DELETE (Exclusão por ID)
app.delete('/api/clientes/:id', (req, res) => {
  const id = Number(req.params.id);
  const indice = clientes.findIndex((c) => c.id === id);

  if (indice === -1) {
    return res.status(404).json({ erro: 'Cliente não encontrado.' });
  }

  const [removido] = clientes.splice(indice, 1);
  return res.status(200).json({
    mensagem: 'Cliente removido com sucesso.',
    registro: removido,
  });
});

// ============================================================================
// ROTAS DE PROCEDIMENTOS (/api/procedimentos)
// ============================================================================

// GET (Listagem Geral + Filtro opcional via req.query: ?categoria=Facial)
app.get('/api/procedimentos', (req, res) => {
  const { categoria } = req.query;
  let resultado = [...procedimentos];

  if (categoria) {
    resultado = resultado.filter(
      (p) => p.categoria.toLowerCase() === String(categoria).toLowerCase()
    );
  }

  return res.status(200).json(resultado);
});

// GET por ID
app.get('/api/procedimentos/:id', (req, res) => {
  const id = Number(req.params.id);
  const procedimento = procedimentos.find((p) => p.id === id);

  if (!procedimento) {
    return res.status(404).json({ erro: 'Procedimento não encontrado.' });
  }

  return res.status(200).json(procedimento);
});

// POST (Criação com validação Zod)
app.post('/api/procedimentos', (req, res) => {
  const validacao = procedimentoSchema.safeParse(req.body);

  if (!validacao.success) {
    return res.status(400).json({
      erro: 'Dados inválidos na requisição.',
      detalhes: validacao.error.flatten().fieldErrors,
    });
  }

  const novoProcedimento = {
    id: proximoProcedimentoId++,
    ...validacao.data,
  };

  procedimentos.push(novoProcedimento);
  return res.status(201).json(novoProcedimento);
});

// PUT (Atualização por ID)
app.put('/api/procedimentos/:id', (req, res) => {
  const id = Number(req.params.id);
  const indice = procedimentos.findIndex((p) => p.id === id);

  if (indice === -1) {
    return res.status(404).json({ erro: 'Procedimento não encontrado.' });
  }

  const validacao = procedimentoSchema.safeParse(req.body);
  if (!validacao.success) {
    return res.status(400).json({
      erro: 'Dados inválidos para atualização.',
      detalhes: validacao.error.flatten().fieldErrors,
    });
  }

  procedimentos[indice] = { id, ...validacao.data };
  return res.status(200).json(procedimentos[indice]);
});

// DELETE (Exclusão por ID)
app.delete('/api/procedimentos/:id', (req, res) => {
  const id = Number(req.params.id);
  const indice = procedimentos.findIndex((p) => p.id === id);

  if (indice === -1) {
    return res.status(404).json({ erro: 'Procedimento não encontrado.' });
  }

  const [removido] = procedimentos.splice(indice, 1);
  return res.status(200).json({
    mensagem: 'Procedimento removido com sucesso.',
    registro: removido,
  });
});

app.listen(PORT, () => {
  console.log(`Servidor Lumi Glow rodando em http://localhost:${PORT}`);
});