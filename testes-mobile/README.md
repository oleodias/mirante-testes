# Testes em celulares virtuais

Embrulha o `index.html` do Mirante em um app, só para ele poder rodar em simuladores. O app que você usa continua sendo o `index.html`; nada aqui muda ele.

| Arquivo | Para quê |
|---|---|
| `www/index.html` | Cópia idêntica do app. `npm run copiar` atualiza e confere |
| `android/`, `ios/`, `capacitor.config.json` | Projetos gerados pelo Capacitor 6.2.4, sem alteração |

No repositório de testes entram também `personas.json` (os 20 do modelo mais os 6 daqui) e `briefs/mirante.md` (o que cada um faz e o que relata).

Usa o Capacitor 6, e não o mais novo, porque o modelo dos testadores compila com Node 20 e Java 17. Essa versão não recebe mais correções: serve para teste, não para publicar um app. Para montar de novo: `npm ci` e `npm run sync`.

**Ainda não foi compilado.** Onde este projeto foi criado não há Android Studio nem Xcode. A primeira compilação acontece no GitHub.

**O que esta etapa não cobre:** as barras do Safari, o ícone na Tela de Início e o que acontece com os dados ali. Um app embrulhado usa o motor do Safari, mas não é o Safari.
