---
sources: [summaries/0042 - MergePRAG - Orthogonal Merging of Passage-experts for Multi-hop Parametric RAG.md]
brief: RAG that turns retrieved evidence into parameter updates.
---

# Parametric Retrieval-Augmented Generation

Parametric Retrieval-Augmented Generation (PRAG) is a family of methods that goes beyond standard [[concepts/retrieval-augmented-generation|retrieval-augmented generation]] by converting retrieved passages into **model parameter updates** rather than using them only as temporary context.

## Core idea

In classic RAG, retrieved documents are appended to the prompt, and the model answers using in-context evidence. In PRAG, the retrieved content is distilled into parameter-space changes, allowing the model to incorporate external information more directly and persistently.

This makes PRAG a bridge between:
- [[concepts/retrieval-augmented-generation|retrieval-based grounding]], and
- [[concepts/parametric-knowledge-adaptation|parametric knowledge adaptation]]

## Why it matters

PRAG aims to address common limitations of prompt-only retrieval:
- **Context inefficiency**: long retrieved passages consume tokens.
- **Noise sensitivity**: irrelevant or distracting passages can hurt generation.
- **Weak persistence**: useful retrieved facts are not stored in the model.

By mapping passages into parameter updates, PRAG can encode knowledge more compactly and potentially reuse it across related queries.

## Relationship to MergePRAG

The source document [[summaries/0042 - MergePRAG - Orthogonal Merging of Passage-experts for Multi-hop Parametric RAG]] presents an extension of PRAG called **MergePRAG**.

Key PRAG-related ideas from that paper include:
- **Passage experts**: each retrieved passage is transformed into a parameter update candidate.
- **Continual merging**: multiple retrieved passages can be integrated sequentially.
- **Multi-hop support**: the method is designed for iterative retrieval and reasoning, not only single-pass retrieval.
- **Orthogonal merging**: the paper uses Gram–Schmidt-based merging to reduce conflicts between passage-derived updates.
- **Critical-layer parameterization**: only selected layers are updated for efficiency.

## Conceptual comparison

### Standard RAG
- Evidence stays in the prompt
- Easy to implement
- Limited by context window and prompt noise

### Parametric RAG
- Evidence is turned into weights or updates
- More compact representation of retrieved knowledge
- Better suited to persistent adaptation

### MergePRAG-style multi-hop PRAG
- Multiple retrieval steps are integrated over time
- Retrieved passages are merged in parameter space
- Designed for tasks like multi-hop open-domain QA and reasoning-aware knowledge editing

## Related concepts

- [[concepts/retrieval-augmented-generation]]
- [[concepts/parametric-knowledge-adaptation]]
- [[concepts/multi-hop-reasoning]]
- [[concepts/knowledge-editing]]
- [[concepts/orthogonal-parameter-merging]]
- [[concepts/passsage-experts]]