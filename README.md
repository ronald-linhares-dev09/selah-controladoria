## Selah
Sistema de prestação e gestão de consultorias financeiras baseado em um diagnóstico empresarial fornecido por um questionário estratégico. Cada questionário é composto por 7 pilares, que representam áreas específicas de uma empresa, que possuem blocos de perguntas principais - essenciais para o diagnóstico e perguntas validações - auxiliam validar a pergunta principal. O diagnóstico é feito através de indicadores que analisam a maturidade de cada setor empresarial e o nível de conexões entre cada setor da empresa.
O sistema também conta com um CRM, para que o consultor consiga gerenciar os contratos ativos, bem como verificar as receitas geradas e as projetadas para um dado período.

## Stacks
- **Front-End :** React + Vite + TypeScript - Tailwind CSS - Node (24.15.0)
- **Deploy :** Vercel (frontend)

## Funcionalidades 
- PDF com diagnóstico empresarial baseado nos indicadores de maturidade e de conexões, com acréscimo da conclusão do consultor
- Diagnóstico delimitado por uma Análise dos Indicadores identificando possíveis setores fragilizados e setores com bom desenvolvimento
- Planilha Excel com perguntas e respostas de validação segregadas pelo bloco e pilar a que pertencem
- Dashboards que informam : 
   Receita projetada para 6 meses com bases no contratos ativos 
   Categorização dos clientes 
   Receita Gerada por cada Cliente
- Cadastro e Pipeline de Clientes com categorização em :
  Prospecção - apenas cadastro realizado
  Em Negociação - cadastro realizado e reunião agendada
  Diagnóstico - questionário respondido e contrato em aberto
  Contratado - contrato fechado
- Cadastro de Contratos e Pipeline de Contratos - informando o valor contratado e a validade do contrato

## Como Rodar Localmente
Copie `.env.example` para o `.env`e preencha :

| Variável | Importância  | O que é |
| -------- | --------- | ------- |
| `VITE_API_URL` | essencial | URL do servidor na qual o backend com a API está hospedado |
| `VITE_SUPABASE_URL` | essencial | URL utilizada para consultar o banco |
| `VITE_SUPABASE_ANON` | essencial | Chave pública utilizada para iniciar a sessão no banco de dados via supabase-js |

**Pré-Requisitos** : Node (24.15.0), Projeto Ativo no SUPABASE

```bash
git clone https://github.com/ronald-linhares-dev09/selah-controladoria.git
cd selah-controladoria
cp .env.example .env
npm install
npm run dev
```

## Arquitetura
````
src/
├── components/ # componentes e elementos de interface do app
├── pages/      # páginas do app identificadas por função
├── config/     # alocação das variáves de ambiente importadas do .env
├── contexts/   # provider de autenticação contendo - login, logout e ouvinte do supabase-js
├── core/       # corpo das requisições - com estrutura de Header e Tratamento de Erros - feitas ao banco
├── lib/        # funções de ínicio de sessão com o banco, de autenticação e de obtenção do token
├── schemas/    # interfaces TypeScript - de cada entidade do projeto - utilizadas nas requisições 
├── services/   # requisições categorizadas por entidade - endpoint - método - formato do body, estruturadas com o core.ts
└── utils/      # funções utilitárias de : cálculo de nota dos pilares e formatação/máscara de dados : CPF, Telefone, CEP e CNPJ
````

## Decisões Técnicas

**Obtenção de token e Persistência de Sessões iniciadas com um ouvinte do supabase-js** Dessa forma, o token não é congelado eem estado de aplicação. Com o supabase-js, especificamente com um RefreshToken e um PersistSession no cabeçalho do auth de ínicio de sessão, uma vez autenticado, o usuário realiza cada requisição com um token válido, e sessões iniciadas são persistidas através do ouvinte, tornando o sistema fluido, seguro e sem logins desnecessários. ([ADR 0001](docs/adr/0001-refresh-token.md))

**Padronização da estrutura de requisições em um arquivo core.ts** Nesse caso, a estrutura do Header e o tratamento de erros é feito em único local apenas, seguido de uma estrutura de services e schemas separados por entidade que vão compor as requisições. Essa nova estrutura garante fluidez e praticidade em caso de necessidade de refatoração na estrutura das requisições. ([ADR 0002](docs/adr/0002-camada-services.md))





