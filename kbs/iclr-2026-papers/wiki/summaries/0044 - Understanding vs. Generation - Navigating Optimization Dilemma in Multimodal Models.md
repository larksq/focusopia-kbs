---
doc_type: short
full_text: sources/0044 - Understanding vs. Generation - Navigating Optimization Dilemma in Multimodal Models.md
---

# Understanding vs. Generation: Navigating Optimization Dilemma in Multimodal Models

**Source type:** Accepted ICLR 2026 OpenReview paper  
**Venue:** ICLR 2026 Poster  
**Authors:** Sen Ye, Mengde Xu, Shuyang Gu, Di He, Liwei Wang, Winston Hu  
**Primary area:** Applications to computer vision, audio, language, and other modalities  
**Keywords:** Unified Multimodal Large Models, Text-to-image generation, Reasoning Models

## Source Links
- OpenReview: https://openreview.net/forum?id=1smez00sCm
- PDF: https://openreview.net/pdf/9cb37af2c704524d6bfbc2e5a20fe21cd4b20884.pdf
- Local PDF: `var/topic-research/source-libs/iclr-2026-papers/pdfs/0044__1smez00sCm__understanding-vs-generation-navigating-optimization-dilemma-in-multimodal-models.pdf`

## Summary
This paper studies a core optimization tension in [[concepts/multimodal-models|multimodal models]]: improving generative ability can degrade understanding, while improving understanding can weaken generation. The authors frame this as an optimization dilemma caused by conflict between generation and understanding objectives, creating competition inside the model.

To address this, they propose **Reason-Reflect-Refine (R3)**, a multi-step framework that reformulates single-step generation into a **generate-understand-regenerate** process. Instead of treating generation as a one-shot output problem, R3 explicitly inserts understanding into the generation loop so the model can reason about what it produced, reflect on it, and refine it.

## Key Ideas
- **Generation vs. understanding tradeoff:** The paper argues that the two capabilities are not naturally aligned during optimization.
- **Conflict-driven degradation:** The main cause of the dilemma is described as a competitive relationship between generation and understanding within the model.
- **R3 framework:** A structured iterative process that uses the model’s own understanding ability to improve generation.
- **Multi-step generation:** Replaces direct generation with a more deliberate loop of output, evaluation, and revision.

## Main Findings
- R3 mitigates the optimization dilemma between understanding and generation.
- The method improves generation quality while also strengthening understanding ability related to the generation process.
- The work suggests that explicit reasoning during generation can help unify multimodal capabilities more effectively than a single-step approach.

## Why it matters
This paper contributes a practical training and inference strategy for [[concepts/unified-multimodal-models|unified multimodal models]] and highlights a broader design principle: if generation and understanding compete, then the model may need a reflective loop to balance them.

## Related concepts
- [[concepts/multimodal-models]]
- [[concepts/unified-multimodal-models]]
- [[concepts/generation-understanding-tradeoff]]
- [[concepts/reason-reflect-refine]]
- [[concepts/multistep-generation]]

## Related Concepts
- [[concepts/multi-modal-learning]]
- [[concepts/loss-design]]
- [[concepts/prompt-chaining]]
- [[concepts/task-weighting]]
- [[concepts/stochastic-optimization]]
- [[concepts/neural-symbolic-ai]]
- [[concepts/multi-step-retrieval]]
