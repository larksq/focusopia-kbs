---
doc_type: short
full_text: sources/0023 - Q-RAG - Long Context Multi‑Step Retrieval via Value‑Based Embedder Training.md
---

# Q-RAG: Long Context Multi-Step Retrieval via Value-Based Embedder Training

## Overview
Q-RAG is an accepted ICLR 2026 Oral paper that proposes a new approach for [[concepts/reinforcement-learning|reinforcement learning]]-based multi-step retrieval in [[concepts/retrieval-augmented-generation|retrieval-augmented generation (RAG)]]. Instead of fine-tuning a small LLM to plan retrieval steps, Q-RAG fine-tunes the embedder itself with RL to support long-context, multi-hop search more efficiently.

## Main Idea
Most RAG systems perform a single retrieval step, which can fail on questions that require iterative evidence gathering. Q-RAG addresses this by training the embedder with a value-based objective so it can better support multi-step retrieval decisions across long contexts.

This makes the retrieval component itself more adaptive, while avoiding the higher resource cost of end-to-end fine-tuning of retrieval-planning LLMs.

## Key Contributions
- Introduces a value-based RL training approach for the embedder in multi-step retrieval.
- Targets open-domain question answering where simple one-shot retrieval is insufficient.
- Provides a resource-efficient alternative to multi-step retrieval methods that rely on LLM fine-tuning.
- Reports state-of-the-art results on long-context benchmarks including BabiLong and RULER.
- Demonstrates strong performance on contexts up to 10M tokens.

## Findings
The paper claims that training the embedder with RL can improve multi-step retrieval quality enough to outperform prior approaches on challenging long-context benchmarks. The result suggests that retrieval quality can be improved without shifting the full burden onto a larger language model.

## Why It Matters
Q-RAG is important because it reframes multi-step retrieval as a learnable retrieval policy problem rather than only a language-model planning problem. That makes it relevant for scalable [[concepts/long-context-retrieval|long-context retrieval]] and practical [[concepts/open-domain-question-answering|open-domain QA]] systems.

## Related Concepts
- [[concepts/multi-step-retrieval]]
- [[concepts/offline-reinforcement-learning]]
- [[concepts/stochastic-optimization]]
- [[concepts/loss-design]]
- [[concepts/adaptive-compute]]
- [[concepts/parameter-efficient-fine-tuning]]
- [[concepts/transfer-learning]]
- [[concepts/reinforcement-learning]]
- [[concepts/retrieval-augmented-generation]]
- [[concepts/long-context-retrieval]]
- [[concepts/open-domain-question-answering]]
- [[concepts/embedding-models]]

## Source Links
- OpenReview: https://openreview.net/forum?id=MS9nWFY7LG
- PDF: https://openreview.net/pdf/4949b625d7a7f3fa5138bd6098f1328306e019f6.pdf
- Code: https://github.com/griver/Q-RAG

## Metadata
- Venue: ICLR 2026 Oral
- Primary area: reinforcement learning
- Authors: Artyom Sorokin, Nazar Buzun, Aleksandr Anokhin, Egor KONSTANTINOVICH VEDERNIKOV, Petr Anokhin, Mikhail Burtsev, Evgeny Burnaev