---
doc_type: short
full_text: sources/0042 - MergePRAG - Orthogonal Merging of Passage-experts for Multi-hop Parametric RAG.md
---

# MergePRAG: Orthogonal Merging of Passage-experts for Multi-hop Parametric RAG

## Overview
MergePRAG is an ICLR 2026 poster paper that extends [[concepts/retrieval-augmented-generation|retrieval-augmented generation]] into the multi-hop setting by converting retrieved passages into parameter updates rather than only context tokens. The paper frames this as **multi-hop parametric RAG (PRAG)** and proposes a continual merging mechanism that sequentially integrates evidence across retrieval steps.

## Main contribution
The central idea is to represent each retrieved passage as a **passage expert** and then merge these experts into the model using **orthogonal merging**. To reduce interference between experts, MergePRAG applies the **Gram–Schmidt process** so that newly added passage information conflicts less with previously merged knowledge. The method is paired with **critical-layer parameterization**, which focuses updates on the most important layers to improve efficiency.

## Key ideas
- **Multi-hop retrieval support**: unlike earlier PRAG methods, MergePRAG is designed for iterative retrieval and reasoning.
- **Passage experts**: each passage is translated into a parameter update candidate.
- **Orthogonal merging**: passage experts are merged in a way that reduces redundancy and parameter conflict.
- **Critical-layer parameterization**: only selected layers are parameterized to encode passage information efficiently.
- **Continual integration**: retrieved evidence is accumulated across hops instead of being handled as a single-shot update.

## Findings
The paper reports that MergePRAG consistently outperforms both:
- standard and state-of-the-art [[concepts/retrieval-augmented-generation|RAG]] methods, and
- existing parametric adaptation methods.

It is evaluated on multi-hop open-domain QA and reasoning-aware knowledge editing, where it shows both stronger effectiveness and better efficiency.

## Why it matters
MergePRAG addresses a key limitation of prior PRAG systems: they typically assume one retrieval pass. By supporting multi-hop reasoning and reducing parameter interference through orthogonal merging, the method offers a more scalable bridge between retrieval and parametric memory.

## Source
- Paper title: MergePRAG: Orthogonal Merging of Passage-experts for Multi-hop Parametric RAG
- OpenReview: https://openreview.net/forum?id=FSL1J2gmJV
- PDF: https://openreview.net/pdf/e46b5a6188fa952a06d6d3f80fec8738dea746fe.pdf
- Code release planned: https://github.com/Liu-Xuebing/MhQA_hypernetwork

## Related concepts
- [[concepts/multi-hop-reasoning]]
- [[concepts/retrieval-augmented-generation]]
- [[concepts/parametric-knowledge-adaptation]]
- [[concepts/knowledge-editing]]
- [[concepts/orthogonal-parameter-merging]]

## Related Concepts
- [[concepts/parametric-rag]]
- [[concepts/multi-step-retrieval]]
- [[concepts/parameter-efficient-fine-tuning]]
- [[concepts/transfer-learning]]
