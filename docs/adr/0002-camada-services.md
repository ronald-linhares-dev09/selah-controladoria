## Contexto
O corpo das requisições feitas ao backend estava presente em cada page, ou seja, cada page conhecia o mesmo formato de header, tratamento de erro e a forma de obtenção do token,  o que trazia um aspecto de acoplamento desnecessária ao código, bem como a necessidade de refatoração de cada request em cada page do app caso houvesse um alteração simples na API, por exemplo um versionamento. 

## Opções
Diante disso, era possível segregar cada requisição por entidade em uma service, e posteriomente importa-la nas pages em que elas seriam utilizadas. Nesse caso, haveria uma redução expressiva de repetição e acoplamento, mas o corpo padrão da request com o fetch ainda seria repetido, bem como a mecânica de obtenção do token, que seria feito em cada corpo de requisição.
Também havia a possibilidade de manter a estrutura da requisição em cada page - incluindo headers e tratamento de erros, e criar uma função para obtenção do token em um arquivo .ts separado, e posteriomente importa-lo em cada requisção de cada page. Aqui persistiria o mesmo problema de acoplamento, com a repetição da estrutura das requisições.
Outra opção, que é a mais válida visando a redução de repetições e a praticidade de ajustes, seria criar a estrutura padrão da fetch em um core.ts, importar essa estrutura ao service de cada entidade, adicionando o endpoint, os métodos correspondentes e se necessário, arquivos no body, e posteriomente importar o service na page específica. Nesse caso, cada schema referente aos dados de envio ou de recebimento das requisições é separado por entidade em um folder schemas e posteriormente importado no service específco para uso.

## Decisão e Consequência
A opção com core.ts mais camada de services foi a escolhida, e o resultado foi justamente tornar o processo de requisições extremamente ágil, favorecendo alterações pontuais, já que cada parte da requisição está sendo segregada. Ou seja, tomando como exemplo, a page de Clientes terá apenas um bloco try/catch com a call da função referente a operação que se deseja fazer : Obter dados, Deletar Cliente ou Atualizar dados de um cliente. 
A forma de implementação utilizada foi implementar page por page, criando services e schemas por entidade e posteriormente validando. Nesse contexto, como o sistema já estava funcionando, a fim de mantê-lo no ar e funcional, essa forma de implantação foi a escolhida.
Além disso, a visualização da arquitetura de pastas traz uma compreensão melhor sobre como funciona o projeto e consequentemente orienta melhor decisões :
src/
├── core/     # estrutura padrão da fetch
├── schemas/     # types dos dados recebidos ou enviados por entidade
└── services/        # endpoints + Options (methods e body) da requisição separados por entidade