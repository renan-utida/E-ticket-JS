# 🎟️ e-Ticket - Sistema de Ingressos Online

Projeto desenvolvido durante o curso **Lógica de programação: praticando com desafios**, da plataforma **Alura**.

Este é o quarto de cinco projetos práticos do curso, focado em aplicar conceitos de controle de estoque, validações e manipulação do DOM através de um sistema de venda de ingressos online.

---

## 📌 Sobre o projeto

O e-Ticket é um sistema interativo de venda de ingressos que simula a compra de entradas para eventos. O sistema possui quantidade limitada de ingressos para cada tipo de setor e permite que o usuário selecione o tipo desejado, defina a quantidade e realize a compra, com atualização em tempo real do estoque disponível.

---

## 🎮 Funcionalidades

- ✅ Seleção entre três tipos de ingressos (Pista, Cadeira Superior, Cadeira Inferior)
- ✅ Definição de quantidade de ingressos desejada
- ✅ Verificação de disponibilidade em tempo real
- ✅ Atualização automática do estoque após compra
- ✅ Validação de quantidade (não permite valores zero ou negativos)
- ✅ Limpeza automática do campo após cada operação
- ✅ Alertas informativos para o usuário

---

## 🎯 Como funciona

### 📊 Estoque inicial
- **Pista:** 100 ingressos
- **Cadeira Superior:** 200 ingressos
- **Cadeira Inferior:** 400 ingressos

### 1️⃣ Seleção de ingresso
O usuário escolhe um dos tipos disponíveis no menu dropdown.

### 2️⃣ Definição de quantidade
- Digite a quantidade desejada no campo "Qtde."
- Sistema valida se a quantidade é maior que zero

### 3️⃣ Validações realizadas
**Antes da compra:**
- ✅ Verifica se quantidade é maior que zero
- ✅ Verifica se há ingressos suficientes em estoque

**Durante a compra:**
- Se **válido**: Deduz do estoque e confirma compra
- Se **inválido**: Exibe mensagem de erro apropriada

### 4️⃣ Atualização do estoque
Após cada compra bem-sucedida:
- Quantidade disponível é atualizada na tela
- Campo de quantidade é limpo automaticamente

---

## 🧠 Conceitos praticados

### Manipulação do DOM
- `document.getElementById()` - Recuperar elementos
- `.value` - Obter valores de inputs e selects
- `.textContent` - Ler e modificar texto de elementos

### JavaScript
- **Funções com parâmetros** - Reutilização de lógica
- **parseInt()** - Conversão de String para Number
- **Estruturas condicionais** - `if/else` para validações
- **Operações matemáticas** - Subtração para controle de estoque
- **Validação de dados** - Múltiplas verificações

### Lógica de Programação
- Controle de estoque (disponibilidade)
- Validação de entradas do usuário
- Separação de responsabilidades em funções
- Tratamento de diferentes cenários (sucesso/erro)

---

## 💻 Código JavaScript

### Função principal `comprar()`
```javascript
function comprar(){
    let tipoIngresso = document.getElementById('tipo-ingresso').value;
    let quantidade = parseInt(document.getElementById('qtd').value);

    // VALIDAÇÃO ADICIONAL (implementada além do curso)
    if (quantidade <= 0){
        alert('Por favor, indique um valor positivo!');
        document.getElementById('qtd').value = '';
        return;
    }

    // Direciona para função específica de cada tipo
    if (tipoIngresso == 'pista'){
        comprarPista(quantidade);
    } else if (tipoIngresso == 'superior'){
        comprarSuperior(quantidade);
    } else {
        comprarInferior(quantidade)
    }

    // LIMPEZA AUTOMÁTICA (implementada além do curso)
    document.getElementById('qtd').value = '';
}
```

### Exemplo de função de compra (Pista)
```javascript
function comprarPista(qtd){
    let quantidadePista = parseInt(document.getElementById('qtd-pista').textContent);
    
    if (qtd <= quantidadePista){
        alert('Compra realizada com sucesso!');
        quantidadePista = quantidadePista - qtd;
        document.getElementById('qtd-pista').textContent = quantidadePista;
    } else {
        alert('Quantidade indisponível para tipo pista');
    }
}
```

---

## ✨ Melhorias implementadas

### 🚀 Validação de quantidade
```javascript
if (quantidade <= 0){
    alert('Por favor, indique um valor positivo!');
    document.getElementById('qtd').value = '';
    return;
}
```

### 🧹 Limpeza automática do campo
```javascript
document.getElementById('qtd').value = '';
```

Estas melhorias foram adicionadas além do conteúdo base do curso para:
- ✅ Prevenir compra com quantidade zero ou negativa
- ✅ Limpar o campo após cada operação (sucesso ou erro)
- ✅ Melhorar a experiência do usuário
- ✅ Evitar comportamentos inesperados

---

## 🛠️ Tecnologias utilizadas

- **HTML5** - Estrutura da página (fornecida pela Alura)
- **CSS3** - Estilização visual (fornecida pela Alura)
- **JavaScript (ES6+)** - Lógica e interatividade (desenvolvido durante o curso)

---

## 📂 Estrutura do projeto
```text
📁 ingressos-online
 ├── 📁 assets
 │   ├── 📁 PNG
 │   │   ├── Logo e-tricket.png
 │   │   ├── Arrow down.png
 │   │   └── Imagem com borda.png
 │   ├── 📁 SVG
 │   │   ├── Grafismo verde.svg
 │   │   └── Hachuras.svg
 │   └── Ingresso.svg
 ├── 📁 styles
 │   ├── style.css
 │   └── _reset.css
 ├── 📁 js
 │   └── app.js
 ├── index.html
 └── README.md
```

---

## ▶️ Como executar

### Opção 1: Abrir diretamente
1. Faça o download dos arquivos do projeto
2. Abra o arquivo `index.html` em seu navegador

### Opção 2: Live Server (VS Code)
1. Instale a extensão "Live Server" no VS Code
2. Clique com botão direito em `index.html`
3. Selecione "Open with Live Server"

---

## 📷 Exemplo de uso
```text
┌──────────────────────────────────────────┐
│  Compre seu ingresso                     │
├──────────────────────────────────────────┤
│  Escolha o tipo                          │
│  [Cadeira inferior            ▼]         │
│                                          │
│  Qtde. [5]                               │
│  [Comprar]                               │
│                                          │
│  ────────────────────────                │
│  Quantidade disponível                   │
│  ────────────────────────                │
│  Pista                         100       │
│  Cadeira superior              200       │
│  Cadeira inferior              395       │
└──────────────────────────────────────────┘

✅ Compra realizada com sucesso!
```

<img width="1919" height="917" alt="image" src="https://github.com/user-attachments/assets/4aed35ab-d006-442a-919c-9b997e881434" />

<img width="1919" height="920" alt="image" src="https://github.com/user-attachments/assets/60b88505-0257-43d7-a11f-4b0c33002569" />

<img width="1894" height="867" alt="image" src="https://github.com/user-attachments/assets/c1ecb16c-7ede-4d28-ba86-4b6edab3bfcb" />

<img width="1895" height="902" alt="image" src="https://github.com/user-attachments/assets/519d169c-1e10-4597-83c6-134b851692c8" />

---

## 🎓 Aprendizados do curso

### Durante as aulas
- ✅ Seleção de elementos do DOM
- ✅ Recuperação de valores de select e input
- ✅ Conversão de tipos com `parseInt()`
- ✅ Estruturas condicionais aninhadas
- ✅ Funções específicas por categoria
- ✅ Controle de estoque/disponibilidade
- ✅ Atualização dinâmica de conteúdo
- ✅ Feedback ao usuário com `alert()`

### Melhorias implementadas
- ✅ Validação de entrada do usuário (valores positivos)
- ✅ Limpeza automática de formulário
- ✅ Prevenção de comportamentos indesejados
- ✅ Melhoria na experiência do usuário

---

## 🔍 Fluxo de validações
```
Usuário clica em "Comprar"
        ↓
Quantidade > 0?
    ├─ NÃO → Alerta + Limpa campo + Para
    └─ SIM → Continua
        ↓
Tipo de ingresso?
    ├─ Pista → comprarPista()
    ├─ Superior → comprarSuperior()
    └─ Inferior → comprarInferior()
        ↓
Tem estoque suficiente?
    ├─ SIM → Deduz estoque + Alerta sucesso
    └─ NÃO → Alerta indisponível
        ↓
Limpa campo de quantidade
```

---

## 🚀 Possíveis melhorias futuras

- [ ] Implementar carrinho de compras
- [ ] Adicionar sistema de pagamento
- [ ] Mostrar valor total da compra
- [ ] Histórico de compras
- [ ] Sistema de reserva temporária
- [ ] Validação de CPF/e-mail
- [ ] Diferentes preços por setor
- [ ] Interface de administração
- [ ] Relatório de vendas
- [ ] Sistema de desconto/cupom

---

## 📚 Curso de referência

- **Lógica de programação: praticando com desafios**
- **Plataforma:** Alura
- **Foco:** JavaScript e lógica de programação
- **Projeto:** 4 de 5 projetos práticos do curso

---

## 👨‍💻 Autor

[<img loading="lazy" src="https://github.com/user-attachments/assets/b4f96f4b-542e-4988-9bc1-b1acf22a41a1" width=115><br><sub>Renan Dias Utida</sub>](https://github.com/renan-utida)

**Renan Dias Utida**  
Estudante de Engenharia de Software

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/renan-dias-utida-1b1228225/)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/renan-utida)

---

## 📄 Licença

Este projeto foi desenvolvido exclusivamente para fins educacionais durante o curso da Alura.

---

## 📝 .gitignore
```gitignore
# Arquivos do sistema
.DS_Store
Thumbs.db

# Arquivos do VS Code
.vscode/

# Arquivos de log
*.log
```
