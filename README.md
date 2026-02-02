# DevShop - Mini E-commerce

Um mini e-commerce funcional desenvolvido como desafio técnico para a vaga de Desenvolvedor Frontend Junior na Uncode.

## 🎯 Requisitos Atendidos

✅ Framework: Next.js com TypeScript  
✅ Servidor: Next.js API Routes  
✅ Responsividade: Mobile-first (375px a 1440px)  
✅ Deploy Público: Vercel  
✅ Funcionalidades: Home, Filtro de busca, Detalhes, Carrinho, Header, Footer  

## 📋 Funcionalidades

- ✅ Listagem de produtos com imagem, nome e preço
- ✅ Filtro de busca 
- ✅ Página de detalhes do produto
- ✅ Adicionar/remover produtos do carrinho
- ✅ Aumentar/diminuir quantidade
- ✅ Carrinho persistente (localStorage)
- ✅ Cálculo automático de total
- ✅ Responsivo e bonito

## 🚀 Como Rodar Localmente

1. **Clone o repositório:**
```bash
git clone https://github.com/Gabrielfbarros/desafio-dev-2026
cd desafio-ecommerce
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Rode o servidor de desenvolvimento:**
```bash
npm run dev
```

4. **Acesse: http://localhost:3000.**

## 📂 Estrutura do Projeto

```text
src/
├── app/
│   ├── api/products/            # API routes    
│   ├── products/[id]/page.tsx   # Página de detalhes
│   ├── layout.tsx               # Layout principal
│   └── page.tsx                 # Home page
├── components/
│   ├── Footer.tsx               # Cabeçalho
│   ├── Header.tsx               # Rodapé
│   ├── ProductCard.tsx          # Card do produto
│   ├── SearchContext.tsx        # Filtro de busca
│   └── Cart/                    # Componentes do carrinho
├── lib/
│   └── products.ts              # Funções de dados
├── styles/
│   └── global.css               # Estilização
└── types/
    └── product.ts               # Tipos TypeScript
```
## 🔗 Link do Deploy
- 🌐 Acesse aqui: https://seu-projeto.vercel.app

## 💡 Decisões Técnicas

### Por que Next.js?
* Framework React com suporte nativo a Server Components
* Rotas de API já integradas (sem precisar de Express)
* Deploy super simples na Vercel
* SEO otimizado
* Perfeito para iniciantes

### Por que TypeScript?
* Segurança de tipos
* Melhor autocompletar
* Previne bugs comuns

### Por que Context API?
* Simples para gerenciar estado do carrinho
* Não precisa de biblioteca adicional
* Aprendizado para trabalhos futuros (Zustand, Redux)

### Persistência
* `localStorage`: salva o carrinho mesmo fechando a página
* Ideal para e-commerce

## 📊 Diferenciais Implementados

* ✅ **TypeScript completo**
* ✅ **Componentes bem estruturados**
* ✅ **Context API para gerenciamento de estado**
* ✅ **Tailwind CSS para styling rápido**
* ✅ **localStorage para carrinho persistente**
* ✅ **Design responsivo**

## 📝 Notas de Desenvolvimento

Este projeto foi desenvolvido com foco em:

1. **Clareza de código** - Fácil de entender e manter
2. **Componentização** - Reutilização de componentes
3. **Responsividade** - Funciona em qualquer tela
4. **Boas práticas** - Estrutura profissional

## 📬 Suporte

Dúvidas? Abra uma issue ou entre em contato!

---
**Desafio Uncode - Janeiro 2026**