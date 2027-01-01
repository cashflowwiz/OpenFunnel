---
source: f6f61f04f1
slug: seguranca-do-site
title: Segurança: o que protege seu site e seus compradores | OpenFunnel
h1: Seis níveis de segurança, do cartão ao servidor.
description: Como o OpenFunnel protege o seu negócio: cartões que nunca passam pelo seu site, login sem senha, chaves criptografadas e um banco de dados que é só seu.
alt: A página de login de um site com o OpenFunnel, pedindo o código de seis dígitos enviado por e-mail
---

O seu site guarda os dados dos seus clientes, os seus cursos e as chaves da sua conta de pagamento. Veja o que protege tudo isso, nível por nível, e o que depende de você.

> - **Os números dos cartões nunca passam pelo seu site.** Eles vão direto para a Stripe, a Whop ou a SquidLane.
> - **Não há senha para roubar.** As pessoas entram com um código enviado por e-mail.
> - **Cada pessoa só vê o que é dela**, e o seu servidor confere isso toda vez.
> - **As suas chaves são criptografadas**, e o banco de dados é só seu.

## Nível 1: pagamentos

O comprador digita os dados do cartão na página da Stripe ou da SquidLane, ou no formulário da Whop. O seu site nunca vê o número. Para as renovações e as ofertas com um clique, ele guarda uma referência que só funciona com a sua própria conta.

- **Ninguém consegue mudar um preço.** A cada pedido, o seu servidor calcula de novo a oferta, o desconto e o total.
- **Ninguém consegue forjar um pagamento.** As mensagens da Stripe, da Whop e da SquidLane são assinadas, e o seu site confirma direto com elas antes de liberar um curso.
- **Ninguém paga duas vezes por engano.** Um clique duplo, ou a mesma mensagem enviada duas vezes, conta uma vez só.

## Nível 2: login

Não há senha para adivinhar, reutilizar ou perder. A pessoa digita o e-mail e recebe um link e um código de seis dígitos.

- **O código vale uma vez só, por 15 minutos.** Ele para de funcionar depois de cinco erros, e cada e-mail tem dez tentativas por dia. O link do e-mail de boas-vindas também vale uma vez só, por três dias.
- **A página de login não revela quem tem conta.** A resposta é a mesma para qualquer e-mail, cadastrado ou não.
- **As sessões expiram sozinhas**, depois de 30 dias para um membro e de 7 dias para um administrador. Um botão desconecta você de todos os dispositivos.
- **Um site novo espera por você.** Ninguém consegue assumir o controle dele sem o código de configuração que você recebe ao colocar o site no ar.

## Nível 3: quem vê o quê

Em cada página e em cada ação, o seu servidor confere quem está pedindo.

- **Cursos.** De uma aula bloqueada, a página só recebe o título. Não há vídeo nem texto escondido nela para alguém extrair.
- **Administração.** As páginas do painel só abrem para administradores. Para um membro, a resposta é "página não encontrada".
- **Membros.** Um nunca vê o e-mail do outro. Um post com link, vídeo ou arquivo espera a sua aprovação, e os comentários não aceitam links.
- **Apps de IA.** Se você ativar o MCP, um membro pode deixar um app ler os cursos dele, e nada mais. O app perde o acesso junto com ele, e você pode cortar para um membro ou para todos.
- **Afiliados.** Eles veem as próprias vendas e comissões, mas não quem comprou.

## Nível 4: as suas chaves

As chaves que você cola, da Stripe, da Whop, da SquidLane, da Twilio ou da systeme.io, são criptografadas antes de serem salvas.

- **O que decifra essas chaves não está no banco de dados.** Fica nas configurações do seu servidor, então quem roubar uma cópia do banco de dados não consegue ler as suas chaves.
- **Elas nunca mais são mostradas**, nem para você. A tela só diz que existe uma chave salva.
- **Uma chave limitada basta.** A Stripe permite criar uma chave apenas com as permissões necessárias. O [guia de configuração](https://github.com/goulagglobal/OpenFunnel#6-connect-your-services) lista quais são.

## Nível 5: ataques às suas páginas

As suas páginas trafegam criptografadas (HTTPS), e cada um dos ataques mais comuns encontra um obstáculo.

- **Código infiltrado em uma página não roda.** O navegador só executa scripts que trazem uma marca sorteada a cada visita.
- **Texto continua sendo texto.** O que visitantes e membros escrevem nunca é tratado como código, e os arquivos que eles enviam não conseguem executar nada.
- **Ninguém consegue exibir o seu site dentro de outro** para enganar as pessoas e fazê-las clicar.
- **Os robôs são contidos.** Há um limite de tentativas para login, formulários de cadastro, pedidos, cupons de desconto, comentários e mensagens.
- **Os pixels de anúncio ficam fora das páginas sensíveis.** Os pixels do Google, da Meta e do TikTok não carregam nas páginas de login, de convite e de descadastro, porque o endereço delas pode ser um link privado. Já na área de membros, eles carregam.

## Nível 6: a sua própria hospedagem

O OpenFunnel não é um serviço compartilhado. O seu site roda na sua própria conta, com um banco de dados só dele.

- **Nenhum outro negócio divide esse espaço com você.** Uma invasão em outro lugar não atinge os seus clientes.
- **Nós não temos como entrar.** Não existe conta do OpenFunnel, e o seu site não nos envia nada.
- **Qualquer pessoa pode conferir.** O [código é público](https://github.com/goulagglobal/OpenFunnel), assim como os testes automáticos de pagamentos e de acesso.

## O que depende de você

- **A sua caixa de e-mail.** Quem tem acesso a ela consegue entrar no seu site. Ative a verificação em duas etapas nela e na sua conta de hospedagem.
- **O seu código de configuração.** Enquanto o seu site não consegue enviar e-mails, esse código e o seu endereço de e-mail bastam para entrar como administrador. Não passe o código para ninguém.
- **As atualizações.** Uma correção chega ao seu site quando você atualiza, pela [página Lançar](/launch#update). O seu conteúdo e os seus membros são mantidos.
- **Os backups.** A ExtraOrbital faz backups no plano pago, não no gratuito. No seu próprio servidor, quem configura é você.
- **A sua equipe.** Todo administrador pode mudar tudo, então só adicione pessoas em quem você confia.

## O que ele ainda não faz

- **Perfis de acesso para a sua equipe**, com apenas parte das permissões.
- **Uma segunda etapa no login**, como um aplicativo autenticador.
- **Um aviso de cookies** para os seus pixels de anúncio.
- **Uma auditoria externa.** Nenhuma empresa verificou o código, e ele não tem nenhuma certificação.

## Perguntas frequentes

### O que um invasor encontraria em uma cópia do meu banco de dados?

Nomes, dados de contato, pedidos, mensagens e o texto dos seus cursos. Nenhum número de cartão, nenhuma senha e nada que permita ler as suas chaves.

### Software open source é menos seguro?

Qualquer pessoa pode ler o código, tanto quem procura falhas quanto quem as corrige. O que importa é usar a versão mais recente, então atualize o seu site quando sair uma nova. A [lista de novidades](/#updates) diz o que mudou.

### Ele ajuda com a LGPD e com o GDPR europeu?

Ele guarda a prova de cada consentimento, coloca um link de descadastro nos seus e-mails, exporta os seus contatos e permite excluir o contato de quem pedir. A conta de um membro ainda não pode ser excluída pelo painel de administração. Escrever a política de privacidade é com você, e pedir o consentimento também, se usar pixels de anúncio.

### O que a página Lançar faz com a minha conta da ExtraOrbital?

Ela cria o seu site ou o atualiza, e mais nada. O acesso que você dá dura no máximo uma hora. Nós não o guardamos: ele fica criptografado no seu próprio navegador e é apagado assim que o seu site entra no ar.
