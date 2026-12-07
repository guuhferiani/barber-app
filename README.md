# Barber App

Aplicação full-stack de agendamento para barbearias, construída a partir do design no Figma com **Next.js (App Router)**, **Tailwind CSS**, **shadcn/ui**, **Prisma ORM**, **Neon PostgreSQL** e **Google OAuth 2.0**.

![Barber App Preview](docs/preview.png)

## Funcionalidades

- **Home:** saudação personalizada, busca por barbearia ou serviço, filtros rápidos por categoria (*Cabelo*, *Barba*, *Acabamento*, *Sobrancelha*, *Massagem*, *Hidratação*), agendamentos confirmados, recomendados e populares.
- **Página da Barbearia:** banner, endereço, nota e total de avaliações, descrição, lista de serviços com preços e telefones com cópia rápida.
- **Agendamento em Tempo Real:** seleção de data no calendário (`pt-BR`) e horários disponíveis com bloqueio automático de horários já reservados no banco.
- **Gestão de Agendamentos (`/bookings`):** separação entre *Confirmados* e *Finalizados*, detalhes da reserva com mapa, cancelamento e avaliação por estrelas (atualizando a nota da barbearia).
- **Autenticação:** Login com **Google OAuth 2.0** persistindo usuários no Neon, além de opção de login rápido para testes locais.

## Stack

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Estilização & UI:** Tailwind CSS v4 + shadcn/ui (`@base-ui/react`) + Lucide Icons
- **Banco de Dados:** Neon PostgreSQL + Prisma ORM (`@prisma/adapter-neon`)
- **Autenticação:** Google OAuth 2.0 + sessão via cookie `httpOnly` assinado

## Como rodar localmente

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Configure o arquivo `.env` na raiz do projeto:
   ```env
   DATABASE_URL="sua-connection-string-do-neon"
   AUTH_SECRET="sua-chave-secreta"
   GOOGLE_CLIENT_ID="seu-client-id.apps.googleusercontent.com"
   GOOGLE_CLIENT_SECRET="seu-client-secret"
   ```

3. Gere o Prisma Client e execute o servidor de desenvolvimento:
   ```bash
   npx prisma generate
   npm run dev
   ```

4. Acesse `http://localhost:3000`.
