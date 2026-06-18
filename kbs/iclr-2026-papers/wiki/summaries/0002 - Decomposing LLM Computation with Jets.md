---
doc_type: short
full_text: sources/0002 - Decomposing LLM Computation with Jets.md
---

# Decomposing LLM Computation with Jets

## Overview
This paper proposes **Jet Expansions**, a framework for decomposing language model computation into explicit paths and complementary remainders. The central idea is to use jet operators, a generalization of truncated Taylor expansions, to “cut through” the entanglement of transformer computations and expose structured, inspectable components.

## Source
- **Paper title:** Decomposing LLM Computation with Jets
- **OpenReview:** https://openreview.net/forum?id=u6JLh0BO5h
- **PDF:** https://openreview.net/pdf/1673c50e0097be73d6945813a79ffe2bdb7cf10d.pdf
- **Venue:** ICLR 2026 Poster
- **Primary area:** interpretability and explainable AI
- **Authors:** Yihong Chen, Xiangxiang Xu, Pontus Stenetorp, Sebastian Riedel, Luca Franceschi

## Key ideas
- **Jet operators** provide a systematic way to expand computational graphs.
- The method separates a model into:
  - **explicit input-to-output computational paths**
  - **remainder terms** capturing what is left over after the cut
- This offers a principled way to analyze models whose internal features are highly entangled after training.
- The decomposition is intended to support scalable model inspection rather than only local feature attribution.

## Main contributions
### 1. A new decomposition framework
Jet Expansions formalize a way to rewrite LLM computation into interpretable parts. This is positioned as a more general operator than existing post-hoc probing approaches.

### 2. A foundation for model inspection
The framework enables a kind of structured “model archaeology,” where one can inspect how information flows through the network via explicit computational paths. This makes it useful for [[concepts/interpretability]], [[concepts/transformers]], and [[concepts/model-auditing]].

### 3. Connection to Logit Lens
The paper shows that Jet Expansions **ground and subsume Logit Lens**, suggesting Logit Lens can be viewed as a special case or approximation within the broader jet-based decomposition view.

### 4. Path-structure analysis
The authors report a **(super-)exponential path structure** as recursive residual depth increases, highlighting how quickly the space of decomposed computation can grow.

### 5. Practical interpretability applications
The framework is used for several downstream interpretability tasks, including:
- sketching a transformer language model with **n-gram statistics** extracted from internal computations
- indexing model toxicity levels **without curated benchmarks**

## Findings and implications
- Transformer computations are deeply entangled, but jet-based decomposition offers a way to expose more modular structure.
- The method may help with **interpretability**, **controllability**, and **auditing** of LLMs.
- The ability to derive structured summaries such as n-gram tables suggests a bridge between neural computation and symbolic-style representations.
- Benchmark-free toxicity indexing points toward applications in [[concepts/model-monitoring]] and [[concepts/ai-safety]].

## Notable concepts
- [[concepts/interpretability]]
- [[concepts/explainable-ai]]
- [[concepts/transformers]]
- [[concepts/neural-symbolic]]
- [[concepts/model-auditing]]
- [[concepts/ai-safety]]
- [[concepts/controllability]]
- [[concepts/n-grams]]

## One-sentence takeaway
Jet Expansions provide a new mathematical lens for decomposing LLM computation into inspectable paths, enabling richer interpretability than standard probing methods.

## Related Concepts
- [[concepts/model-decomposition]]
- [[concepts/neural-symbolic-ai]]
