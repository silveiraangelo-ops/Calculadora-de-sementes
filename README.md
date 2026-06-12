# 🔬🌱 Calculadora de Sementes

Uma aplicação web simples, moderna e interativa desenvolvida com **HTML5, CSS3 e JavaScript (Vanilla)** para auxiliar produtores, engenheiros agrónomos e entusiastas da agricultura a calcular a quantidade estimada de sementes necessárias para o plantio em uma determinada área.

---

## 📋 Sobre o Projeto

O cálculo é baseado na área total do terreno (em metros quadrados) e no espaçamento desejado entre as plantas. A ferramenta calcula a área útil ocupada por cada planta (Espaçamento × Espaçamento) e divide a área total por esse valor para obter a quantidade ideal de sementes.

---

## 🗂️ Estrutura do Projeto

O projeto é composto por 3 arquivos principais:

* **`index.html`**: Estrutura semântica da aplicação e formulário de entrada.
* **`style.css`**: Design responsivo com uma paleta de cores inspirada na natureza (tons de verde e terra).
* **`script.js`**: Lógica de validação de dados e processamento matemático do cálculo.

---

## 🚀 Como Executar o Projeto

Como o projeto utiliza apenas tecnologias front-end nativas, não é necessário instalar dependências ou configurar servidores.

1. **Descarregue ou clone** este repositório para o seu computador.
2. Certifique-se de que os três arquivos (`index.html`, `style.css` e `script.js`) estão na **mesma pasta**.
3. Dê dois cliques no arquivo **`index.html`** para o abrir diretamente em qualquer navegador web (Chrome, Firefox, Edge, Safari, etc.).

---

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Tags semânticas para acessibilidade e estruturação.
* **CSS3:** Layout baseado em design limpo, variáveis de transição suave e total responsividade para dispositivos móveis.
* **JavaScript (ES6):** Manipulação do DOM (Document Object Model), validação de formulários em tempo real e formatação numérica localizada (`pt-PT` / `pt-BR`).

---

## 🧮 Lógica do Cálculo

O script executa a seguinte fórmula matemática para a estimativa:

1. `Área por Planta = Espaçamento × Espaçamento`
2. `Total de Sementes = Área Total ÷ Área por Planta`

*Nota: O resultado é arredondado para baixo utilizando `Math.floor()` para garantir uma estimativa realista baseada em plantas completas.*

---

## 📄 Licença

Este projeto é de uso livre para fins educativos ou comerciais. Sinta-se à vontade para clonar, modificar e distribuir.
