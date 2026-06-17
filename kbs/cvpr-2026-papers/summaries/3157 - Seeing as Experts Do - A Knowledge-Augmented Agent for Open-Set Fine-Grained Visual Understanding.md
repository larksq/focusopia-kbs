---
doc_type: short
full_text: sources/3157 - Seeing as Experts Do - A Knowledge-Augmented Agent for Open-Set Fine-Grained Visual Understanding.md
---

# 3157. Seeing as Experts Do: A Knowledge-Augmented Agent for Open-Set Fine-Grained Visual Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Seeing as Experts Do: A Knowledge-Augmented Agent for Open-Set Fine-Grained Visual Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Seeing_as_Experts_Do_A_Knowledge-Augmented_Agent_for_Open-Set_Fine-Grained_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Seeing_as_Experts_Do_A_Knowledge-Augmented_Agent_for_Open-Set_Fine-Grained_CVPR_2026_paper.pdf

## Abstract-backed summary

Fine-grained visual understanding is shifting from static classification to knowledge-augmented
reasoning, where models must justify as well as recognise. Existing approaches remain limited by
closed-set taxonomies and single-label prediction, leading to significant degradation under open-set
or context-dependent conditions. We present the Knowledge-Augmented Fine-Grained Reasoning Agent
(KFRA), a unified framework that transforms fine-grained perception into evidence-driven reasoning.
KFRA operates through a three-stage closed reasoning loop that emulates expert analysis. It first
performs open-vocabulary detection and web-scale retrieval to generate category hypotheses. It then
conducts discriminative regions localisation by aligning textual knowledge with visual evidence
through a global-to-local focusing mechanism. Finally, it integrates all multimodal evidence within
a large multimodal model to perform interpretable reasoning. Unlike existing agents that treat
retrieval and reasoning as independent processes, KFRA establishes a retrieval-grounding coupling
that converts retrieved knowledge into spatially grounded evidence for verification. This design
enables factual, interpretable, and task-agnostic reasoning across diverse fine-grained scenarios.
To evaluate this capability, we construct FGExpertBench, a benchmark designed to assess reasoning
depth and cross-task generalisation across six knowledge dimensions. Extensive experiments
demonstrate that KFRA consistently surpasses both standalone large multimodal models and current
agent frameworks, achieving up to 19 percent improvement in reasoning accuracy and delivering
evidence-grounded interpretability in open-set fine-grained visual understanding.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/open-vocabulary-detection|Open-Vocabulary Detection]]
- [[concepts/open-world-learning|Open-World Learning]]
- [[concepts/open-world-recognition|Open-World Recognition]]

## Source note

- [[sources/3157 - Seeing as Experts Do - A Knowledge-Augmented Agent for Open-Set Fine-Grained Visual Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Junhan, Zhou, Zilu, Tong, Yujun, Chang, Dongliang, Luo, Yitao, Ma, Zhanyu

