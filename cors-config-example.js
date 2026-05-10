// Exemplo de configuração CORS no backend (Express.js)
import cors from 'cors';

const corsOptions = {
  origin: process.env.NODE_ENV === 'production'
    ? 'https://seudominio.com' // Domínio de produção
    : 'http://localhost:3000', // Frontend Next.js em desenvolvimento
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true, // Permite cookies/sessões
};

app.use(cors(corsOptions));

// Ou para permitir todas as origens (apenas desenvolvimento):
// app.use(cors({ origin: true, credentials: true }));