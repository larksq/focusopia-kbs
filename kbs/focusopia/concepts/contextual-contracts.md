---
sources: [summaries/tested-library-contracts-4fa5c64f.md]
brief: Contracts valid only within a specific client context
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2246
focusopia_cluster_tags:
  - focusopia/cluster/e-graphs-2246
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/e-graphs-1621
  - focusopia/cluster/e-graphs-1949
  - focusopia/cluster/e-graphs-1980
  - focusopia/cluster/e-graphs-2219
  - focusopia/cluster/e-graphs-2246
---

# Contextual Contracts

## Definition
Contextual contracts are method contracts that are designed to hold **in the context of a specific client program**, rather than as fully global specifications for a library method. They are a weaker and often easier-to-infer alternative to classical modular contracts.

## Why They Matter
In library verification, a single global contract may be too strong, too hard to infer, or simply unnecessary for proving a particular client correct. Contextual contracts narrow the scope of specification to what the client actually needs, which can make verification more practical.

This idea appears in [[summaries/tested-library-contracts-4fa5c64f]], where the authors use contextual contracts as part of a framework for verifying client programs that call complex libraries.

## Core Properties
- **Client-specific**: they only need to be valid in the execution context of a given client.
- **Easier to infer**: because they can ignore behaviors irrelevant to the client.
- **Useful for verification**: they can still be strong enough to prove the client program correct.
- **Complement modular contracts**: contextual contracts can substitute for or refine classical modular contracts when global specifications are difficult.

## Role in Verification Modulo Tested Library Contracts
The paper treats contextual contracts as part of a counterexample-guided learning loop:
1. propose a candidate contract,
2. test it against the library implementation,
3. refine it using solver and testing counterexamples,
4. combine it with inferred inductive invariants to verify the client.

This makes contextual contracts an intermediate specification layer between raw code behavior and fully modular API contracts.

## Related Concepts
- [[concepts/modular-contracts]]
- [[concepts/contract-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/compositional-reasoning]]
- [[concepts/program-synthesis]]

## Summary
Contextual contracts are a practical specification form for library verification: they trade universality for client relevance, making it easier to infer contracts that are sufficient for proof while remaining consistent with testing.