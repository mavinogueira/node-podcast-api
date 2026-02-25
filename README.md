---

# 🎙 Podcast Manager API

API REST desenvolvida para gerenciamento de Podcasts e Episódios, utilizando Node.js, TypeScript, Express e Prisma ORM com PostgreSQL.

O objetivo do projeto é demonstrar organização em camadas, modelagem relacional e boas práticas no desenvolvimento de APIs.

---

## 📌 Sobre o Projeto

A aplicação permite:

* Criar podcasts
* Listar podcasts
* Criar episódios vinculados a um podcast
* Listar episódios de um podcast específico

A arquitetura foi estruturada separando responsabilidades entre rotas, controllers e services, garantindo melhor organização e escalabilidade.

---

## 🛠 Tecnologias Utilizadas

* Node.js
* Express
* TypeScript
* Prisma ORM
* PostgreSQL

---

## 🏗 Arquitetura

O projeto segue o padrão de separação em camadas:

src/

* controllers → Responsáveis por lidar com requisições e respostas HTTP
* services → Contêm a lógica de negócio e comunicação com o banco
* routes → Definição dos endpoints
* config → Configuração do Prisma
* server.ts → Inicialização da aplicação

Essa organização facilita manutenção, testes e evolução do sistema.

---

## 🗄 Modelagem de Dados

### Podcast

* id (PK)
* title
* description
* author
* createdAt

### Episode

* id (PK)
* title
* description
* podcastId (FK)
* createdAt

Relacionamento:
Um Podcast pode possuir vários Episódios (1:N).

---

## 🚀 Endpoints

### Criar Podcast

POST /podcasts

Body:

```json
{
  "title": "Nome do Podcast",
  "description": "Descrição do Podcast",
  "author": "Autor"
}
```

---

### Listar Podcasts

GET /podcasts

Retorna todos os podcasts ordenados por data de criação (mais recentes primeiro).

---

### Criar Episódio

POST /episodes

Body:

```json
{
  "title": "Título do Episódio",
  "description": "Descrição do Episódio",
  "podcastId": 1
}
```

---

### Listar Episódios de um Podcast

GET /podcasts/:id/episodes

Retorna todos os episódios vinculados ao podcast informado.

---

## ⚙ Como Executar o Projeto

1. Clonar o repositório:

```
git clone <url-do-repositorio>
```

2. Instalar dependências:

```
npm install
```

3. Criar arquivo .env na raiz do projeto com:

```
DATABASE_URL="postgresql://user:password@localhost:5432/database"
```

4. Executar migrations do Prisma:

```
npx prisma migrate dev
```

5. Iniciar a aplicação:

```
npm run dev
```

Servidor disponível em:

```
http://localhost:3000
```

---

## 🎯 Objetivo Técnico

Este projeto foi desenvolvido com foco em:

* Construção de API REST estruturada
* Uso de ORM para persistência relacional
* Aplicação de arquitetura em camadas
* Organização de código escalável
* Tipagem com TypeScript

---

