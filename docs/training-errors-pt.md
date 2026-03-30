# Projeto de treinamento: defeitos injetados e prompts de exemplo

Este documento descreve problemas **intencionais** no código para exercícios de depuração assistida por IA. **Não** é uma lista de bugs de produção.

---

## Erros de compilação e de ferramentas

Problemas que aparecem no `tsc`, no bundle do Metro ou no Jest antes do app rodar de forma saudável.

| ID | Área | Sintoma | Onde investigar |
|----|------|---------|-----------------|
| **C1** | Resolução de módulo | `Cannot find module '@src/componentss'` (TypeScript). Jest: módulo `componentss` não encontrado. Metro não resolve o import. | `src/modules/Auth/components/LoginForm/index.tsx` — caminho do import de `Button` / `Input` |

### Prompts de exemplo (português)

- *"O projeto falha no TypeScript com erro de módulo inexistente. Encontre o import errado e corrija."*
- *"O Jest falha ao carregar a árvore do app porque um módulo não foi resolvido. Siga a pilha de require e ajuste o caminho."*
- *"O Metro diz que não consegue resolver `@src/componentss`. Qual deveria ser o import correto?"*

---

## Erros de comportamento, runtime e configuração nativa

Problemas ao usar o app, na interface ou em configuração nativa / loja. O app pode **compilar** depois que o **C1** for corrigido.

| ID | Área | Sintoma | Onde investigar |
|----|------|---------|-----------------|
| **B1** | iOS / Face ID | Face ID pode falhar; revisão da App Store pode rejeitar o build se houver biometria sem texto de uso. | `ios/MobileApp/Info.plist` — falta `NSFaceIDUsageDescription` |
| **B2** | React Navigation | Toque em **Continuar** na Welcome não leva ao fluxo de auth (nome de stack errado no `reset`). Possível erro no console sobre ação de navegação não tratada. | `src/modules/Welcome/screens/Welcome/index.tsx` — argumento de `replace(...)` |
| **B3** | i18next | Subtítulo sob a saudação mostra a chave crua (ex.: `heroSubMissingKey`) em vez do texto traduzido. | `src/modules/Home/screens/Home/index.tsx` — `t('...')` e `src/locales/.../home.json` |
| **B4** | Redux Persist | Idioma/tema (`config`) persistem, mas **auth/sessão não** após fechar e reabrir o app. | `src/store/index.ts` — `persistConfig.whitelist` |
| **B5** | UI de login | Toque no botão principal **Continuar** do login não faz nada (handler não ligado). | `src/modules/Auth/components/LoginForm/index.tsx` — `onPress` do `Button` |
| **B6** | React Hook Form + Yup | O Yup inclui `email` (sem `Controller` correspondente) e os inputs usam `username` e `password`; validação e erros não batem com os campos visíveis (relevante após corrigir **B5** / **C1**). | Mesmo arquivo — `Yup.object({ ... })` vs `name` dos `Controller` |
| **B7** | Dependências do `useEffect` | Efeito que deveria ir para Home quando logado omite `isFocused`; casos estranhos ao mudar foco. | `LoginForm` — array de dependências do efeito com `replace('HomeStack')` |
| **B8** | Tipografia | Título da dica usa `fontFamily` não ligada ao app; o sistema usa fonte fallback (sutil). | Tela `Home` — estilo `TrainingMissingFont` |
| **B9** | Layout / empilhamento | O header colorido do hero fica **por cima** do card de perfil que sobrepõe a área (`zIndex` do `hero` maior que o do `bodySafe`), escondendo ou dificultando toque na parte superior do card. | Tela `Home` — `styles.hero` vs `styles.bodySafe` (`zIndex`) |

### Prompts de exemplo (português)

- *"O Face ID falha no iOS. Verifique as strings de privacidade no Info.plist."*
- *"Continuar na tela de boas-vindas não faz nada. Revise a navegação e os nomes das rotas no stack raiz."*
- *"Na Home, um texto mostra `heroSubMissingKey`. Corrija chaves i18n e os JSON de locale."*
- *"Depois de matar o app, o usuário desloga mas o idioma continua. Por quê?"*
- *"O botão de continuar no login não tem efeito. Rastreie do botão até o handler de submit do formulário."*
- *"A validação do login não corresponde aos campos na tela. Alinhe o schema Yup com os nomes dos campos do react-hook-form."*
- *"Depois do login, a navegação para Home falha em alguns casos de foco. Revise as dependências do useEffect."*
- *"Na Home, o cabeçalho colorido cobre o card de perfil e parte do conteúdo fica escondida. Corrija o empilhamento do layout (z-index / ordem)."*
- *"Na Home, o título da dica usa uma fonte personalizada que não está ligada ao projeto. Remova ou registre a fonte corretamente."*

---

## Mapeamento rápido (tema do plano → ID)

| Tema de treino | ID |
|----------------|-----|
| Falta de `NSFaceIDUsageDescription` | B1 |
| Nome de rota de navegação errado | B2 |
| Import / alias quebrado | **C1** |
| Chave i18n errada ou inexistente | B3 |
| Whitelist do Redux Persist | B4 |
| Botão de login sem ação | B5 |
| Yup vs campos do formulário | B6 |
| Dependências de hooks | B7 |
| Fonte ausente / errada | B8 |
| Layout quebrado / z-index | B9 |

---

## Nota para o instrutor

Guarde um gabarito interno (arquivo + alteração exata) para avaliar respostas de IA ou de alunos. Corrija **C1** primeiro se quiser que `tsc`, testes e Metro passem antes de depurar só comportamento.
