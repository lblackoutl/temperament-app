# Aprendizados do Desenvolvimento do Quiz de Temperamentos

## Problemas Encounterados e Soluções

### 1. Bug na Lógica de Resultados

**Problema:** O quiz não exibia os resultados ao final. A condição `current >= questions.length` era atingida mas o estado `loading` não permitia a renderização correta.

**Causa:** Uso de `setTimeout` com `loading` para transição, mas a lógica de renderização estava confusa e mal estruturada.

**Solução:** Substituir por estado booleano simples (`showResult`) que controla diretamente a exibição dos resultados:
```tsx
const [showResult, setShowResult] = useState(false);

function handleAnswer(type: Temperamento) {
  setScores(prev => ({ ...prev, [type]: prev[type] + 1 }));
  if (current + 1 < questions.length) {
    setCurrent(prev => prev + 1);
  } else {
    setShowResult(true);
  }
}
```

### 2. Código Duplicado e Estrutura Confusa

**Problema:** O código tinha muitas condições redundantes e lógica duplicada entre renderizações.

**Solução:** Separar em componentes funcionais limpos (`StartScreen`, `QuizScreen`, `ResultScreen`) com props explícitas.

### 3. UI/UX Inconsistente

**Problema:** Uso misto de:
- Estilos inline com `style={{ ... }}`
- Tailwind classes
- Variáveis CSS confusas
- Emojis como ícones

**Solução:** 
- Usar CSS puro em `index.css` com variáveis bem definidas
- Design system consistente
- Mobile-first com breakpoints claros
- Sem dependências de ícones externos (SVG inline ou CSS puro)

### 4. Warnings de Lint Ignorados

**Problema:** Variáveis declaradas mas não usadas (`index`, `idx`, `useEffect`).

**Solução:** Sempre rodar `bun run lint` antes de finalizar e corrigir todos os warnings.

## Boas Práticas Estabelecidas

### Estrutura de Componentes
- Cada tela como componente separado (`StartScreen`, `QuizScreen`, `ResultScreen`)
- Props explícitas e tipadas
- early returns para cada estado

### Estado Global
- Estados separados por responsabilidade (`started`, `current`, `scores`, `showResult`)
- Não usar `setTimeout` para controle de UI (causa bugs sutis)
- usemMemo para cálculos derivados

### CSS
- Variáveis CSS para cores e espaçamentos
- Mobile-first com media queries
- Uma fonte do sistema para performance
- Animações simples (CSS-only)

### Fluxo de Desenvolvimento
1. Escrever código
2. Rodar `bun run lint`
3. Rodar `bun run build`
4. Testar no browser
