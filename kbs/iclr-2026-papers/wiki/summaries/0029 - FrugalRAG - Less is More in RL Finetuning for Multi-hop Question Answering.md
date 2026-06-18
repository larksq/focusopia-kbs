---
doc_type: short
full_text: sources/0029 - FrugalRAG - Less is More in RL Finetuning for Multi-hop Question Answering.md
---

# FrugalRAG: Less is More in RL Finetuning for Multi-hop Question Answering

## Overview
FrugalRAG is an ICLR 2026 poster paper on using [[concepts/reinforcement-learning]] for [[concepts/retrieval-augmented-generation]] in multi-hop question answering. Its central claim is that RL for RAG should not necessarily increase reasoning depth; instead, it can learn to **reduce** unnecessary retrieval steps while maintaining answer quality.

The paper targets the efficiency–accuracy tradeoff in multi-hop QA, especially for [[concepts/small-language-models]] operating under limited compute and retrieval budgets.

## Main contribution
The paper proposes a two-stage finetuning framework called **FrugalRAG**:

1. **Supervised finetuning on a full-exploration policy**
   - The model is trained to generate broad sub-queries and explore the retrieval space more fully.
   - This stage establishes strong search behavior and answer competence.

2. **Reinforcement learning for adaptive pruning**
   - The model is then optimized to reduce retrieval depth based on question difficulty.
   - The reward directly balances answer correctness with retrieval frugality.

This makes the policy more selective: easy questions should use fewer retrieval steps, while harder questions can still explore more when needed.

## Why it matters
Prior RL approaches for reasoning-heavy tasks often improve performance by encouraging more thinking or more steps. FrugalRAG flips that assumption for multi-hop QA:

- It treats retrieval cost as part of the objective.
- It uses RL to learn when **not** to retrieve further.
- It shows that efficiency can be optimized without sacrificing, and sometimes improving, final accuracy.

This is especially relevant for [[concepts/test-time-scaling]] and cost-aware inference in retrieval-heavy systems.

## Reported findings
According to the source note, FrugalRAG reports the following results:

- Competitive performance with only about **1,000 examples**, far less than prior methods that require roughly **10× more data**.
- **State-of-the-art efficiency–accuracy tradeoffs** on HotPotQA and related multi-hop QA benchmarks.
- Roughly **half the retrieval cost** compared with prior approaches.
- Strong **zero-shot generalization** on BrowseCompPlus, where it surpasses other SLM-based baselines.

## Key ideas
- **Frugality as an objective**: fewer retrieval steps can be better if they preserve answer quality.
- **Difficulty-aware control**: the model adapts search depth to question complexity.
- **RL for efficiency**, not just accuracy: the reward function explicitly values reduced search.
- **Data efficiency**: strong results are achieved with relatively few training examples.

## Implications
FrugalRAG suggests a broader design principle for [[concepts/efficient-ai]] systems:

- retrieval policies can be learned to minimize cost,
- multi-hop QA can benefit from adaptive control rather than fixed-depth retrieval,
- and RL can be used to make systems more economical, not merely more verbose or exploratory.

## Source
- OpenReview: https://openreview.net/forum?id=uQKtwdJN0o
- PDF: https://openreview.net/pdf/f4ade2aa9eaa8ab5d6beee0073e8fe73e895357e.pdf

## Related Concepts
- [[concepts/adaptive-compute]]
- [[concepts/multi-step-retrieval]]
- [[concepts/accuracy-cost-tradeoffs]]
- [[concepts/parameter-efficient-fine-tuning]]
- [[concepts/loss-design]]
- [[concepts/stochastic-optimization]]
- [[concepts/transfer-learning]]
