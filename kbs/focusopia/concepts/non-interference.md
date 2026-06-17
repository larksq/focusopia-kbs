---
sources: [summaries/type-based-non-interference-fb5107b7.md]
brief: A security property preventing secret data from affecting public outputs.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2240
focusopia_cluster_tags:
  - focusopia/cluster/unification-2240
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/unification-1615
  - focusopia/cluster/unification-1948
  - focusopia/cluster/unification-1975
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# Non-Interference

Non-interference is a security property stating that **high-security information should not influence what low-security observers can learn**. In other words, secret inputs should not change public outputs in ways that reveal sensitive data.

## Core idea

The concept is usually framed in terms of two security levels:

- **High**: confidential or secret information
- **Low**: public or observable information

A system satisfies non-interference when changes to high-level inputs do not produce distinguishable changes in low-level observations.

## Why it matters

Non-interference is a foundational notion in security type systems and information-flow control. It helps ensure that confidentiality is enforced **statically**, before execution, rather than relying only on runtime checks.

This makes it useful in settings where leakage could occur through:

- direct assignments or message sends
- control flow decisions that reveal secrets indirectly
- distributed protocols and coordinated computations

## In the source document

The paper [[summaries/type-based-non-interference-fb5107b7]] applies non-interference to **choreographic programming**, where a global protocol description is compiled into local behaviors. Its main contribution is a **policy-parametric type system** that prevents leaks from high-security data to low-security observers.

Key techniques used in the paper include:

- **Program-counter discipline** to track implicit flows
- Support for **explicit and implicit information flows**
- **Constraint generation** to reconstruct procedure contexts for recursive programs
- A proof of **termination-insensitive non-interference** under standard small-step semantics

## Related concepts

- [[type systems]]
- [[concepts/implicit-flows]]
- [[security policies]]
- [[concepts/choreographic-programming]]
- [[constraint generation]]
- [[recursive procedures]]
- [[distributed protocols]]

## Intuition

If a secret bit controls whether a public message is sent, then the message can leak the secret even if the secret itself is never directly printed. Non-interference forbids that kind of leak by ensuring that low-level behavior remains independent of high-level secrets.

## Scope note

The source document proves **termination-insensitive** non-interference, meaning that termination behavior itself is not treated as a covert channel in the guarantee being claimed.