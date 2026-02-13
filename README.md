# Montreal Library

Projeto desenvolvido como parte de um teste técnico para vaga de
desenvolvedor.

A aplicação consiste em um sistema simples de gerenciamento de catálogo
de biblioteca, permitindo o cadastro e gerenciamento de:

-   Autores
-   Gêneros
-   Livros

O projeto foi construído com foco em organização, separação de
responsabilidades e boas práticas tanto no backend quanto no frontend.

------------------------------------------------------------------------

## Arquitetura Geral

O projeto está dividido em duas aplicações independentes:

montreal-library/ ├── backend/ (.NET + SQL Server) └── frontend/
(Angular + NgRx)

### Backend

-   .NET Web API
-   Entity Framework Core
-   SQL Server
-   Arquitetura em camadas (Domain, Application, Infrastructure, API)
-   Migrations para versionamento do banco

### Frontend

-   Angular (Standalone API)
-   NgRx (Store + Effects)
-   Organização por feature
-   Separação clara entre estado, efeitos e interface

------------------------------------------------------------------------

## Tecnologias Utilizadas

### Backend

-   .NET
-   Entity Framework Core
-   SQL Server

### Frontend

-   Angular
-   NgRx
-   RxJS
-   CSS puro (sem frameworks externos)

------------------------------------------------------------------------

## Como Executar o Projeto

### 1. Backend

Acesse:

cd backend/src/Library.Api

Restaure dependências:

dotnet restore

Execute as migrations:

dotnet ef database update -p ../Library.Infrastructure -s .

Inicie a API:

dotnet run

O Swagger estará disponível em:

https://localhost:5036/swagger

(Caso apareça outra porta ao rodar o backend substitua 5036 pela porta exibida no terminal.)

------------------------------------------------------------------------

### 2. Frontend

Acesse:

cd frontend/library-spa

Instale dependências:

npm install

Execute:

ng serve

A aplicação estará disponível em:

http://localhost:4200

------------------------------------------------------------------------

## Integração Frontend ↔ Backend

O frontend utiliza um apiBaseUrl configurado em:

src/environments/environment.ts

É necessário que a porta configurada corresponda à porta exibida pelo
backend.

------------------------------------------------------------------------

## Estrutura do Backend

Library.Domain → Entidades e regras de negócio\
Library.Application → Casos de uso\
Library.Infrastructure→ Persistência de dados\
Library.Api → Controllers e configuração

------------------------------------------------------------------------

## Estrutura do Frontend

features/ ├── authors/ ├── genres/ └── books/

Cada feature contém: - actions - reducer - selectors - effects - api
service - page component

------------------------------------------------------------------------

## Decisões Técnicas

-   Uso de NgRx para centralização do estado.
-   Effects para isolamento das chamadas HTTP.
-   Separação clara entre lógica de negócio e UI.
-   Layout simples, limpo e funcional.

------------------------------------------------------------------------

## Melhorias Futuras

-   Autenticação e autorização
-   Paginação nas listagens
-   Testes unitários no frontend
-   Testes de integração no backend
-   Dockerização

------------------------------------------------------------------------
