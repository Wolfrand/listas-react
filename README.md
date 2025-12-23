# Exercício sobre a importância da key em uma lista no React

### **O que são as Keys e para que servem?**

- No React, keys (ou chaves) são atributos especiais que identificam de forma única cada item dentro de uma lista.
- Elas ajudam o React a rastrear quais itens foram alterados, adicionados ou removidos, otimizando a atualização da interface.
- As keys geralmente são usadas quando renderizamos listas com .map().

### **Por que as Keys são importantes?**

- O React usa as keys para decidir quais elementos precisam ser re-renderizados.
- Sem keys corretas, o React pode recriar elementos desnecessariamente, impactando a performance.
- Keys únicas evitam erros no console e garantem que o React gerencie listas corretamente.
