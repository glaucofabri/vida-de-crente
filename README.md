# Vida de Crente 🕊️

> Um jogo de estratégia mobile-first sobre escolhas, equilíbrio e a jornada da vida cristã.

**Vida de Crente** é um simulador de vida baseado em cartas e decisões (estilo *Reigns*), onde o jogador deve equilibrar sua fé, reputação, finanças e saúde física enquanto sobe na hierarquia eclesiástica.

---

## 🎮 Mecânicas de Jogo

O objetivo é sobreviver e evoluir de **Membro** até **Pastor Presidente**. O jogo termina se qualquer um dos seus quatro atributos vitais chegar a zero.

### 1. Os Quatro Pilares
Você deve manter o equilíbrio. Focar demais em uma área pode destruir outra.
*   🔥 **Espírito (Fé):** Sua conexão com Deus e saúde espiritual.
*   🛡️ **Testemunho (Reputação):** Como a igreja e a sociedade veem sua conduta.
*   💰 **Finanças:** Recursos para sustentar sua família e a obra.
*   ⚡ **Energia:** Saúde física e mental.

### 2. O Sistema de Decisões
*   **Swipe:** Deslize as cartas para a **Esquerda** ou **Direita** para tomar decisões.
*   Cada escolha afeta positivamente ou negativamente seus status.
*   **Cartas de Crise:** Se um atributo cair abaixo de 15%, o jogo insere "Cartas de Crise" no baralho, forçando dilemas difíceis para tentar salvar aquele atributo (frequentemente com alto custo moral).

### 3. Hierarquia e Promoção 📈
Existem 7 níveis de carreira eclesiástica (títulos variam por gênero):
1.  Membro
2.  Obreiro(a)
3.  Diácono/Diaconisa
4.  Presbítero/Dirigente
5.  Evangelista/Missionária
6.  Pastor(a)
7.  Pastor(a) Presidente

**Regra de Promoção Rigorosa:**
Ao atingir **100 XP**, o conselho avalia sua promoção. Não basta ter tempo de casa (XP); você precisa ter **qualificações** (Status Mínimos).
*   *Exemplo:* Para virar Pastor, você precisa de Espirito > 80 e Testemunho > 80.
*   **Falha na Promoção:** Se você tiver o XP mas não os atributos, você é considerado "Não Preparado". Seu **XP é resetado para 0**, e você deve tentar o nível novamente.

### 4. Game Over e Disciplina 📉
Se algum atributo chegar a 0, você entra em colapso.
*   **Nível 0 (Membro):** Fim de jogo imediato.
*   **Nível 1+:** O sistema de **Misericórdia** é ativado. Você pode escolher:
    1.  **Aceitar Disciplina:** Você desce um nível na hierarquia (ex: de Pastor para Evangelista), seus atributos críticos são restaurados para um mínimo de sobrevivência (25) e o XP zera.
    2.  **Desistir:** Game Over definitivo.

---

## 🛠️ Destaques Técnicos

O projeto foi construído com foco em performance mobile, tipagem estrita e funcionamento offline.

### Tech Stack
*   **Core:** React 18 + Vite.
*   **Linguagem:** TypeScript (Configuração `strict: true` para robustez).
*   **Estilização:** Tailwind CSS (Build Local via PostCSS).
    *   *Nota:* O projeto não depende de CDNs para estilos, garantindo carregamento rápido e suporte offline.
*   **Áudio:** Web Audio API (Sintetizadores osciladores nativos, sem assets de mp3 pesados).

### Sistema de Armazenamento (Save Slots)
*   Utiliza `localStorage` do navegador.
*   **Limite Rígido:** O sistema gerencia até **7 slots de salvamento**.
*   **Rotação Automática:** Ao tentar salvar em um slot cheio, o jogo identifica o save mais antigo (baseado em timestamp) e o sobrescreve automaticamente, prevenindo erros de `QuotaExceededError`.
*   Suporte a **Auto-Save** opcional configurável no setup inicial.

---

## 🚀 Como Rodar o Projeto

Pré-requisitos: Node.js instalado.

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/seu-usuario/vida-de-crente.git
    cd vida-de-crente
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Rode o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```

4.  **Build para Produção:**
    ```bash
    npm run build
    ```

---

*Desenvolvido com ❤️ e código limpo.*
