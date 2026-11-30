# ORANTIBUS --- Documento de visão e requisitos

**Versão:** 1.0\
**Data:** 29 de novembro de 2026\
**Status:** Documento inicial de visão, escopo e requisitos para
prototipação e planejamento técnico.

------------------------------------------------------------------------

## 1. Visão geral

O **ORANTIBUS** é uma plataforma católica digital voltada à oração, à
espiritualidade e ao acesso organizado a devoções e conteúdos da
tradição católica.

A primeira versão terá como foco principal oferecer uma experiência
digital guiada para rezar o **Santo Terço Mariano** e o **Terço da
Divina Misericórdia**. A plataforma também apresentará uma galeria de
santos e um conteúdo bíblico diário.

O projeto deve unir:

-   **Espiritualidade:** favorecer a oração e a meditação.
-   **Conteúdo:** apresentar mistérios, passagens bíblicas, santos e
    reflexões.
-   **Usabilidade:** tornar as orações acessíveis tanto a pessoas
    experientes quanto a quem está aprendendo.
-   **Identidade visual:** transmitir tradição católica, serenidade,
    acolhimento e elegância.

O ORANTIBUS não deve parecer um dashboard administrativo ou um template
genérico de SaaS. Deve ter a aparência de um portal católico
contemporâneo, com linguagem editorial e forte presença de imagens
sacras.

## 2. Objetivos do projeto

### 2.1. Objetivo principal

Disponibilizar uma experiência digital agradável e organizada para
acompanhar orações católicas, com ênfase no Santo Terço Mariano e no
Terço da Divina Misericórdia.

### 2.2. Objetivos secundários

-   Ajudar o usuário a acompanhar corretamente as etapas das orações.
-   Apoiar a meditação por meio de imagens sacras, reflexões e
    referências bíblicas.
-   Disponibilizar informações introdutórias sobre santos.
-   Apresentar um versículo ou leitura bíblica em destaque na página
    inicial.
-   Estabelecer uma base visual e funcional que permita adicionar novos
    serviços católicos no futuro.

## 3. Público e contexto de uso

A plataforma deve atender:

-   Pessoas que já possuem o hábito de rezar o terço e desejam um
    acompanhamento digital.
-   Pessoas que estão aprendendo a rezar e precisam visualizar os textos
    e a sequência das orações.
-   Pessoas que desejam conhecer os mistérios do Rosário, santos e
    conteúdos de espiritualidade.
-   Visitantes que acessam o site em computadores, tablets ou celulares.

A interface deve ser clara o suficiente para iniciantes, mas discreta e
agradável para quem já conhece as orações.

## 4. Escopo da primeira versão

### 4.1. Funcionalidades incluídas

1.  Página inicial institucional.
2.  Navegação principal do site.
3.  Página do Santo Terço Mariano.
4.  Seleção dos quatro grupos de mistérios.
5.  Recomendação dos mistérios conforme o dia da semana.
6.  Apresentação individual de cada mistério.
7.  Experiência guiada de oração do Santo Terço Mariano.
8.  Página do Terço da Divina Misericórdia.
9.  Contador e acompanhamento do progresso das orações.
10. Exibição recolhível dos textos das orações.
11. Representação visual minimalista das contas do terço.
12. Galeria de santos com abertura de modal.
13. Seção de versículo ou leitura do dia.
14. Página institucional "Sobre".
15. Rodapé institucional.

### 4.2. Fora do escopo inicial

As funcionalidades abaixo são possibilidades futuras e não devem ser
tratadas como implementadas na primeira versão:

-   Consulta e armazenamento de horários de missas.
-   Consulta e armazenamento de horários de confissões.
-   Cadastro de igrejas, paróquias ou comunidades.
-   Busca de igrejas por localização.
-   Área completa de leituras espirituais.
-   Biblioteca extensa de santos e conteúdos.
-   Novenas, ladainhas e outras devoções.
-   Cadastro de usuários e contas pessoais.
-   Favoritos, histórico de orações ou acompanhamento individual.
-   Notificações e lembretes.
-   Painel administrativo para gestão de conteúdo.

A arquitetura deve evitar decisões que impeçam essas expansões, mas não
se deve implementar antecipadamente funcionalidades que não fazem parte
do escopo.

------------------------------------------------------------------------

# 5. Requisitos funcionais

Os requisitos abaixo descrevem o comportamento esperado do produto.
Regras litúrgicas e textos definitivos devem ser conferidos em fontes
católicas confiáveis antes da publicação.

## RF-01 --- Página inicial

O sistema deve apresentar uma página inicial institucional com as
seguintes seções, nesta ordem geral:

1.  Banner principal.
2.  Galeria de santos.
3.  Área de orações.
4.  Versículo ou leitura do dia.
5.  Rodapé institucional.

A composição poderá ser refinada durante o design, preservando a
presença e a hierarquia dessas áreas.

## RF-02 --- Banner principal

O banner deve:

-   Apresentar o nome ORANTIBUS e a proposta da plataforma.
-   Conter uma frase inspiradora relacionada à oração e à fé.
-   Apresentar uma imagem religiosa de qualidade.
-   Oferecer um acesso claro para começar a rezar.
-   Manter contraste e legibilidade adequados.

## RF-03 --- Navegação principal

O cabeçalho deve conter acesso às áreas:

-   Início.
-   Terços.
-   Santos.
-   Sobre.

A área "Terços" deve permitir acesso às duas devoções disponíveis.

A proposta visual inicial prevê símbolos heráldicos de inspiração
vaticana e pontifícia nas extremidades do cabeçalho. Esses elementos são
referências estéticas e não podem sugerir vínculo, administração ou
endosso oficial do Vaticano ou do papado.

Como ainda não existe uma marca gráfica definitiva, o nome ORANTIBUS
deve ser apresentado com um símbolo religioso próprio e provisório,
passível de substituição quando a identidade visual final for
desenvolvida.

## RF-04 --- Área de orações da Home

A Home deve apresentar dois cards grandes, organizados verticalmente:

1.  Santo Terço Mariano --- primeiro e com maior destaque.
2.  Terço da Divina Misericórdia --- abaixo do primeiro.

Cada card deve apresentar imagem religiosa, nome da devoção, breve
descrição e acesso à respectiva página.

Os cards não devem ficar lado a lado na versão desktop.

## RF-05 --- Página do Santo Terço Mariano

A página deve permitir que o usuário escolha um dos quatro grupos de
mistérios:

-   Gozosos.
-   Luminosos.
-   Dolorosos.
-   Gloriosos.

Cada grupo deve apresentar:

-   Imagem representativa.
-   Nome.
-   Breve descrição.
-   Dias da semana tradicionalmente associados.

O sistema deve identificar e destacar os mistérios recomendados para o
dia atual, de acordo com a distribuição semanal adotada pelo projeto. O
usuário deve continuar livre para escolher qualquer grupo.

A recomendação automática não pode impedir a seleção manual.

## RF-06 --- Apresentação individual do mistério

Antes de iniciar a oração de cada mistério, o sistema deve apresentar
uma tela própria contendo:

-   Imagem sacra correspondente ao acontecimento contemplado.
-   Número e nome do mistério.
-   Breve reflexão para meditação.
-   Passagem bíblica relacionada.
-   Ação para iniciar a oração.

A imagem deve ser o principal elemento visual dessa tela, ocupando uma
área ampla e mantendo boa qualidade.

Cada mistério deve possuir imagem própria, adequada ao seu conteúdo. Não
reutilizar uma única imagem genérica para todos os mistérios.

## RF-07 --- Oração guiada do Santo Terço Mariano

A experiência deve conduzir o usuário pela sequência tradicional do
Rosário, incluindo as orações iniciais, as etapas de cada mistério e as
orações finais conforme a estrutura definida para o produto.

Durante a oração, a interface deve apresentar:

-   Imagem do mistério em destaque.
-   Nome do mistério.
-   Identificação da oração atual.
-   Contador da etapa atual.
-   Indicador de progresso.
-   Representação minimalista das contas do terço.
-   Pequeno botão para avançar.
-   Texto completo da oração, com possibilidade de recolher e expandir.

A imagem do mistério deve continuar sendo o elemento visual dominante.
Controles e textos não devem competir com ela.

O contador deve ser facilmente identificado. Nas dezenas, por exemplo,
pode apresentar o formato `03/10`.

O botão de avanço deve ser pequeno, discreto e fácil de localizar. Não
utilizar um botão excessivamente grande ou visualmente dominante.

A representação das contas deve ser minimalista, delicada e complementar
à imagem. Ela deve acompanhar o progresso da oração.

O avanço deve atualizar de maneira coerente o texto da oração, o
contador, a conta destacada e o indicador de progresso.

A sequência, os textos e a quantidade de etapas devem ser validados de
acordo com a forma de oração adotada pelo projeto. O contador não deve
ser tratado como uma sequência arbitrária de cliques.

## RF-08 --- Página do Terço da Divina Misericórdia

A devoção deve possuir página e URL próprias.

Sua experiência será mais direta que a do Santo Terço Mariano,
respeitando a estrutura específica dessa oração.

A página deve apresentar:

-   Imagem tradicional de Jesus Misericordioso em destaque.
-   Identificação da devoção.
-   Texto completo das orações, com opção de recolher e expandir.
-   Contador visível.
-   Representação minimalista das contas.
-   Pequeno botão para avançar.
-   Indicador de progresso.

A sequência deve respeitar a forma tradicional do Terço da Divina
Misericórdia, incluindo suas orações iniciais, dezenas e encerramento
conforme a estrutura editorial escolhida.

Não aplicar a lógica dos quatro grupos de mistérios marianos a essa
devoção.

## RF-09 --- Galeria de santos

A Home deve apresentar uma galeria de santos em cards retangulares.

Os retratos devem ter enquadramento próximo, valorizando os rostos, as
vestimentas e os atributos iconográficos.

Ao selecionar um card, o sistema deve abrir um modal contendo:

-   Imagem ampliada.
-   Nome do santo.
-   Biografia.
-   História e acontecimentos relevantes.
-   Importância para a Igreja Católica.
-   Oração relacionada, quando disponível e validada.

O modal deve possuir uma ação clara de fechamento e não deve prejudicar
a navegação pelo site.

## RF-10 --- Versículo ou leitura do dia

A Home deve conter uma seção editorial com uma Bíblia aberta como
elemento visual.

A seção deve apresentar:

-   Versículo em destaque.
-   Referência bíblica.
-   Data correspondente.
-   Imagem de uma Bíblia aberta.

O conteúdo deve ser coerente com a data apresentada. Não exibir
referências ou textos inventados.

A definição da fonte bíblica, tradução e forma de atualização do
conteúdo deverá ser feita antes da publicação.

## RF-11 --- Página Sobre

O sistema deve disponibilizar uma página institucional que explique:

-   O que é o ORANTIBUS.
-   Qual é sua proposta.
-   Seu propósito de apoiar a oração e a espiritualidade católica.

Não criar histórias fictícias, fundadores, aprovações institucionais ou
vínculos oficiais não confirmados.

## RF-12 --- Rodapé

O rodapé deve apresentar:

-   Nome e identidade visual do ORANTIBUS.
-   Pequeno símbolo religioso.
-   Links para as páginas principais.
-   Acesso às devoções.
-   Informações institucionais disponíveis.
-   Frase curta relacionada à fé.

Não inventar endereço, contato ou dados institucionais.

## RF-13 --- Navegação por páginas

As áreas principais devem possuir páginas e URLs próprias.

O usuário deve conseguir navegar entre Home, Terços, Santos e Sobre sem
depender de uma única página longa.

O modal de detalhes do santo deve funcionar como uma camada sobre a
página da galeria, conforme a proposta de interação.

## RF-14 --- Responsividade

O sistema deve adaptar a interface para desktop, tablet e celular.

A identidade visual deve permanecer consistente. Imagens, textos, menus,
cards e controles devem ser reorganizados de acordo com a largura
disponível.

Nas telas de oração, a imagem do mistério deve continuar recebendo
destaque e os controles devem permanecer legíveis e acessíveis.

## RF-15 --- Animações

O sistema deve utilizar animações suaves e discretas, como:

-   Transições entre páginas.
-   Aparição gradual de imagens e textos.
-   Efeitos leves nos cards.
-   Transições de abertura e fechamento de modais.
-   Atualização visual suave dos indicadores de progresso.

Animações não devem distrair durante a oração nem prejudicar a
navegação.

------------------------------------------------------------------------

# 6. Requisitos não funcionais

## RNF-01 --- Usabilidade

A navegação deve ser intuitiva, com hierarquia clara e linguagem
acessível.

Uma pessoa que nunca utilizou o site deve conseguir encontrar e iniciar
uma oração sem dificuldade.

## RNF-02 --- Acessibilidade

-   Contraste adequado entre texto e fundo.
-   Tamanhos de fonte confortáveis.
-   Elementos interativos com áreas de clique adequadas.
-   Navegação por teclado nos componentes aplicáveis.
-   Identificação acessível de imagens e controles.
-   Não depender exclusivamente de cor para comunicar o progresso.

## RNF-03 --- Desempenho

As páginas devem carregar de forma eficiente, especialmente em conexões
móveis.

Imagens devem ser otimizadas para o contexto de exibição, sem perda
visual perceptível.

Carregamentos de imagens e conteúdos devem apresentar estados adequados
quando necessário.

## RNF-04 --- Consistência visual

Todas as páginas devem seguir a mesma identidade visual, tipografia,
paleta, espaçamentos, componentes e padrões de interação.

## RNF-05 --- Confiabilidade do conteúdo

Textos de orações, referências bíblicas, biografias e informações
religiosas devem ser revisados antes da publicação.

Não utilizar conteúdo gerado sem validação como se fosse fonte religiosa
oficial.

## RNF-06 --- Manutenibilidade

A implementação deve permitir atualizar textos, imagens, referências e
conteúdos sem exigir alterações extensas em partes não relacionadas do
sistema.

## RNF-07 --- Compatibilidade

O site deve funcionar nos navegadores modernos e em diferentes tamanhos
de tela.

## RNF-08 --- Segurança

A implementação deve adotar boas práticas de segurança para a tecnologia
escolhida, proteger eventuais dados processados e evitar exposição de
credenciais ou informações sensíveis.

Na primeira versão, não há necessidade de cadastro de usuários nem de
armazenamento de dados pessoais.

------------------------------------------------------------------------

# 7. Requisitos técnicos e diretrizes de implementação

**Importante:** esta seção estabelece diretrizes para a futura
implementação. A stack definitiva ainda não foi escolhida. As
tecnologias sugeridas abaixo são recomendações iniciais, não decisões já
aprovadas.

## 7.1. Arquitetura da aplicação

A aplicação deve ser organizada em páginas e componentes reutilizáveis.

Sugestão de organização:

-   Layout institucional compartilhado.
-   Cabeçalho e rodapé reutilizáveis.
-   Componentes de cards e galerias.
-   Componente de modal.
-   Componentes de oração e contador.
-   Estruturas de conteúdo para mistérios e devoções.
-   Separação entre apresentação visual, regras de progressão e dados.

Evitar duplicação de componentes e regras entre o Santo Terço Mariano e
o Terço da Divina Misericórdia.

Apesar de possuírem experiências diferentes, as duas devoções podem
compartilhar componentes visuais e mecanismos genéricos de progresso
quando isso fizer sentido.

## 7.2. Stack tecnológica sugerida

A definir conforme as necessidades do projeto.

Uma possibilidade é:

-   **Frontend:** React com Next.js.
-   **Linguagem:** TypeScript.
-   **Estilização:** CSS Modules ou Tailwind CSS, conforme a organização
    escolhida.
-   **Componentes:** componentes próprios e reutilizáveis.
-   **Ícones:** biblioteca consistente de ícones vetoriais.
-   **Conteúdo inicial:** arquivos estruturados em JSON ou TypeScript.
-   **Versionamento:** Git.

Não é obrigatório utilizar backend na primeira versão, caso todo o
conteúdo seja estático e não exista necessidade de persistência.

## 7.3. Rotas sugeridas

Estrutura inicial de URLs:

-   `/` --- Home.
-   `/tercos` --- página de acesso às devoções, caso seja necessária.
-   `/terco-mariano` --- seleção dos mistérios.
-   `/terco-mariano/[grupo]` --- apresentação ou seleção dos mistérios
    do grupo.
-   `/terco-mariano/[grupo]/[misterio]` --- experiência do mistério,
    caso a implementação adote URLs específicas.
-   `/terco-misericordia` --- Terço da Divina Misericórdia.
-   `/santos` --- galeria de santos.
-   `/sobre` --- página institucional.

A estrutura definitiva deve evitar rotas desnecessariamente complexas. A
navegação deve ser clara e permitir compartilhamento de links das
páginas relevantes.

## 7.4. Modelagem do conteúdo

O conteúdo das orações deve ser estruturado em dados, separado da
interface.

Sugestão de entidades conceituais:

### Devoção

-   Identificador.
-   Nome.
-   Descrição.
-   Imagem principal.
-   Tipo de experiência.
-   Etapas.

### Grupo de mistérios

-   Identificador.
-   Nome.
-   Descrição.
-   Dias recomendados.
-   Imagem representativa.
-   Lista de mistérios.

### Mistério

-   Identificador.
-   Número.
-   Nome.
-   Descrição ou reflexão.
-   Referência bíblica.
-   Imagem.
-   Sequência de orações.

### Oração

-   Identificador.
-   Nome.
-   Texto.
-   Tipo de etapa.
-   Posição na sequência.
-   Quantidade de repetições, quando aplicável.

### Santo

-   Identificador.
-   Nome.
-   Imagem.
-   Biografia.
-   História.
-   Importância religiosa.
-   Oração relacionada, quando aplicável.

### Leitura bíblica

-   Data.
-   Texto.
-   Referência.
-   Tradução ou edição bíblica utilizada.

## 7.5. Regras de progressão das orações

A progressão deve ser controlada por uma lógica explícita de etapas.

O sistema deve:

1.  Identificar a devoção selecionada.
2.  Carregar sua sequência de orações.
3.  Identificar a etapa atual.
4.  Exibir o texto correspondente.
5.  Atualizar o contador.
6.  Atualizar a representação visual das contas.
7.  Indicar o progresso.
8.  Avançar para a próxima etapa conforme a sequência definida.
9.  Identificar corretamente o encerramento da devoção.

O contador deve representar a etapa real da oração, não apenas o número
de vezes que um botão foi clicado.

A estrutura deve permitir que o usuário navegue para etapas anteriores e
posteriores, caso essa interação seja definida no design.

## 7.6. Recomendação automática dos mistérios

A recomendação deve utilizar a data local do usuário ou uma referência
de data claramente definida para o projeto.

A regra semanal deve ficar centralizada em uma função ou módulo,
evitando que seja repetida em diferentes páginas.

A seleção automática deve apenas recomendar o grupo correspondente.
Nunca deve impedir a escolha manual.

## 7.7. Gerenciamento de imagens

As imagens devem ser organizadas por finalidade e conteúdo.

Sugestão de diretórios:

-   `/assets/brand`
-   `/assets/mysteries`
-   `/assets/saints`
-   `/assets/devotions`
-   `/assets/institutional`

Cada imagem deve possuir identificação clara e texto alternativo
apropriado.

Devem ser observados direitos autorais, licenças de uso e atribuição
quando necessária. Obras em domínio público podem ser uma boa fonte para
pinturas sacras clássicas.

Não utilizar brasões, fotografias ou obras sem verificar as condições de
uso.

## 7.8. Gerenciamento de conteúdo

Na primeira versão, o conteúdo pode ser mantido em arquivos locais
estruturados.

A implementação deve facilitar a substituição ou ampliação futura por um
CMS ou backend, caso a plataforma passe a publicar leituras, santos,
horários e outros conteúdos com frequência.

Evitar acoplar textos religiosos diretamente a componentes visuais.

## 7.9. Persistência

Não há requisito inicial de cadastro ou autenticação.

O progresso de uma oração pode funcionar apenas durante a sessão atual.

Persistência local do progresso pode ser considerada posteriormente, mas
não deve ser confundida com um histórico sincronizado entre
dispositivos.

## 7.10. SEO e metadados

As páginas principais devem possuir:

-   Títulos próprios.
-   Descrições.
-   URLs legíveis.
-   Metadados adequados para compartilhamento.
-   Estrutura semântica de títulos e conteúdo.

O projeto deve estar preparado para indexação por mecanismos de busca.

## 7.11. Testes

A implementação deve prever testes para:

-   Navegação entre páginas.
-   Seleção manual dos mistérios.
-   Recomendação dos mistérios por dia.
-   Progressão das orações.
-   Atualização do contador.
-   Atualização das contas visuais.
-   Exibição e recolhimento dos textos.
-   Abertura e fechamento dos modais.
-   Responsividade.
-   Comportamento ao concluir uma devoção.

As regras de sequência das orações devem ser testadas separadamente da
interface.

------------------------------------------------------------------------

# 8. Critérios de aceite da primeira versão

A primeira versão poderá ser considerada funcionalmente concluída
quando:

-   [ ] A Home apresentar todas as seções previstas.
-   [ ] O cabeçalho permitir navegar pelas áreas principais.
-   [ ] Os dois terços estiverem disponíveis em páginas próprias.
-   [ ] O usuário conseguir selecionar qualquer grupo de mistérios.
-   [ ] O sistema destacar a recomendação do dia sem bloquear outras
    escolhas.
-   [ ] Cada mistério possuir uma tela de apresentação.
-   [ ] A experiência mariana apresentar imagem, texto, contador e
    progresso.
-   [ ] O contador acompanhar corretamente a sequência de orações.
-   [ ] O texto das orações puder ser recolhido e expandido.
-   [ ] O terço visual acompanhar o progresso.
-   [ ] O Terço da Divina Misericórdia respeitar sua sequência própria.
-   [ ] A galeria de santos abrir os respectivos modais.
-   [ ] A seção bíblica apresentar conteúdo e referência coerentes.
-   [ ] A página Sobre estiver disponível.
-   [ ] O site estiver adaptado para desktop, tablet e celular.
-   [ ] As páginas mantiverem consistência visual e boa legibilidade.

------------------------------------------------------------------------

# 9. Evolução futura

Após a primeira versão, o ORANTIBUS poderá evoluir para uma plataforma
mais abrangente de serviços católicos.

Possíveis módulos futuros:

## 9.1. Missas e confissões

-   Cadastro de igrejas e paróquias.
-   Endereços e informações de contato.
-   Horários de missas.
-   Horários de confissões.
-   Busca por cidade ou região.
-   Filtros por dia e horário.

## 9.2. Biblioteca de santos

-   Catálogo ampliado.
-   Busca por nome.
-   Categorias e datas comemorativas.
-   Conteúdo biográfico aprofundado.

## 9.3. Leituras espirituais

-   Leituras do dia.
-   Reflexões.
-   Conteúdos formativos.
-   Organização por tema.

## 9.4. Novas devoções

-   Novenas.
-   Ladainhas.
-   Orações específicas.
-   Outras formas de devoção católica.

Esses módulos devem ser avaliados e especificados separadamente quando o
escopo da plataforma evoluir.

------------------------------------------------------------------------

# 10. Princípios que devem orientar todas as decisões

1.  **A oração é o centro do ORANTIBUS.** A interface deve servir à
    experiência espiritual, e não competir com ela.
2.  **A imagem do mistério é protagonista.** Não reduzir sua importância
    para acomodar controles desnecessários.
3.  **Tradição e modernidade devem coexistir.** O site deve ter
    aparência contemporânea sem perder sua identidade católica.
4.  **Simplicidade não significa falta de personalidade.** Utilizar
    tipografia, imagens, espaçamento e composição para construir uma
    marca reconhecível.
5.  **Conteúdo religioso exige cuidado.** Orações, referências bíblicas
    e informações sobre santos devem ser verificadas.
6.  **O projeto deve crescer de maneira organizada.** A primeira versão
    deve ser objetiva, mas preparada para receber novos módulos.
7.  **Não sugerir vínculo institucional inexistente.** O ORANTIBUS deve
    ter identidade própria e não se apresentar como plataforma oficial
    do Vaticano, de uma diocese ou de uma paróquia.

**Síntese:** ORANTIBUS é uma plataforma católica de oração e
espiritualidade que busca unir tradição, beleza e funcionalidade. Sua
primeira versão deve oferecer uma experiência especialmente cuidadosa
para o Santo Terço Mariano e o Terço da Divina Misericórdia,
estabelecendo uma base sólida para futuras funcionalidades e serviços
católicos.
