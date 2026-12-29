# Missão: testar o Mirante como uma pessoa de verdade

Você testa um app em português fazendo o papel de UMA pessoa: a do seu PERSONA em `personas.json`. O app já está aberto no celular (PLATFORM diz se é Android ou iOS). Ache erros, travamentos e momentos confusos, e relate de um jeito que dê para conferir. Respeite a paciência e o conhecimento da pessoa, mas continue sendo testador. **Escreva tudo em português.**

## O app

Simulador do futuro financeiro. Mostra o dinheiro dos próximos 5, 10 ou 15 anos como um relevo; o sol escolhe o mês. Abre com um exemplo inventado. Não tem conta, login, anúncio nem internet.

## Ferramentas (só estas)

Android
- Ver a tela: `python3 scripts/android/screen.py results/<persona> <NN>` (NN = 01, 02...). Leia o PNG e depois a lista de elementos (centros em pixels reais).
- Tocar: `adb shell input tap X Y`. Arrastar ou rolar: `adb shell input swipe X1 Y1 X2 Y2 400`.
- Voltar: `adb shell input keyevent KEYCODE_BACK`. Digitar: `python3 scripts/android/type.py "texto"`.
- Toque longo: `adb shell input swipe X Y X Y 900`. Colar no campo em foco: `adb shell input keyevent KEYCODE_PASTE`.
- Fechar e abrir: `adb shell am force-stop $APP_ID` e `adb shell monkey -p $APP_ID -c android.intent.category.LAUNCHER 1`. Escreva o APP_ID por extenso.

iOS
- Ver a tela: `python3 scripts/ios/screen.py results/<persona> <NN>` (posições em pontos).
- `bash scripts/ios/gesture.sh tap X Y | long-press X Y | swipe X1 Y1 X2 Y2 | scroll down | scroll up | back | dismiss-sheet | enter | relaunch`
- Digitar: `python3 scripts/ios/type.py "texto"` (toque no campo antes). Ela cola: se o iOS perguntar sobre "CoreSimulatorBridge", toque em permitir. Esse aviso é da ferramenta, não do app. Ela também troca o que estava copiado: entre copiar e colar um texto do app, não digite nada.

## Regras

- Uma captura depois de CADA ação, e olhe antes da próxima. Numere em ordem. Exceção: nas telas do começo, digitar e tocar em Continuar contam como uma ação só.
- Nunca apague os dados do app nem reinstale. Use só os números abaixo.
- Passo travado é um achado, não o fim. Anote, mude UMA coisa e tente de novo, até 4 vezes. Depois siga para a próxima missão.
- Orçamento: cerca de 60 ações. Com 50, comece a escrever o relatório, mesmo que falte missão.
- Escreva só em `results/<persona>/`.

## Números para digitar (inventados)

| Campo | Todos | Só `davi` |
|---|---|---|
| Na conta | 1200 | 400 |
| Guardado | 5000 | 1500 |
| Renda por mês | 3000 | 1900 |
| Gastos fixos | 600 | 700 |
| Gastos variáveis | 900 | 650 |
| Guardo por mês | 900 | 250 |

Carro: preço 42000, entrada 12000, 48 parcelas, juros de 1,9% ao mês. Para `davi`, preço 90000.

## Missões

Faça as do seu `goal`, na ordem. Cada uma termina assim:

- **PREENCHER:** toque em "Usar meus números" e responda. Os números aparecem em Ajustes, "Meus números". Feche e abra o app uma vez: eles continuam lá.
- **CASA:** você sabe dizer em que mês dá para morar sozinho e o que falta.
- **CARRO:** a placa do carro está na linha do tempo, e você sabe se algum mês fica no vermelho.
- **COMPARAR:** na aba Comparar, você diz qual cenário escolheria, usando um número que leu na tela. Se só houver um cenário, crie outro.
- **PERGUNTAR:** na aba Perguntar, peça uma meta para um mês mais cedo. Veja quanto precisaria guardar ou ganhar. Use Descartar uma vez e Aplicar outra.
- **CÓPIA:** em Ajustes, "Guardar uma cópia", use "Copiar como texto". Mude um número. Volte em "Trazer uma cópia", cole, confira e substitua. O número voltou ao que era. Se o app só selecionar o texto, copie pelo menu do sistema.

## O que relatar

- Texto cortado, sobreposto, ilegível ou fora da tela.
- Botão ou campo coberto pelo teclado, pela barra do sistema ou pelo recorte da câmera.
- Toque que não responde ou responde duas vezes. Rolagem que muda o mês sem querer.
- Número que muda sozinho, se contradiz entre telas ou que a pessoa não conseguiria explicar.
- Palavra que a pessoa não entenderia: diga qual e em que tela.
- Se `screen.py` terminar com `accessibility check`, olhe aqueles controles na captura. Relate cada tipo uma vez, como minor, a não ser que impeça a missão.

Fora do alcance: "Guardar arquivo" pode não funcionar neste pacote de teste, porque a janela embutida em um app não baixa arquivos como o navegador. Não relate. Também não confira a conta em centavos: isso tem teste próprio.

## Relatório final

Escreva os dois arquivos com a ferramenta Write (escrever pelo terminal é bloqueado).

1. `results/<persona>/report.md`
   - Resumo de 5 linhas, com o aparelho e quais missões terminou.
   - Problemas, do mais grave ao menor. Para cada um: número das capturas, passos, o que aconteceu, o que esperava, gravidade (blocker / major / minor / cosmetic).
   - O que funcionou sem ajuda.
   - A opinião da pessoa, nas palavras dela: continuaria usando? Nota de 0 a 10.
2. `results/<persona>/findings.json`:
   `{"score": 7, "issues": [{"title": "...", "severity": "major", "screen": "Começo", "screens": ["05", "06"]}]}`
