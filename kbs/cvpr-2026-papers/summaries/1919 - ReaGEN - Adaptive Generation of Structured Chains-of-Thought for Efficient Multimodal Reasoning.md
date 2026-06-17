---
doc_type: short
full_text: sources/1919 - ReaGEN - Adaptive Generation of Structured Chains-of-Thought for Efficient Multimodal Reasoning.md
---

# 1919. ReaGEN: Adaptive Generation of Structured Chains-of-Thought for Efficient Multimodal Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** ReaGEN: Adaptive Generation of Structured Chains-of-Thought for Efficient Multimodal Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tian_ReaGEN_Adaptive_Generation_of_Structured_Chains-of-Thought_for_Efficient_Multimodal_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tian_ReaGEN_Adaptive_Generation_of_Structured_Chains-of-Thought_for_Efficient_Multimodal_Reasoning_CVPR_2026_paper.pdf

## Abstract-backed summary

Large Vision Language Models (LVLMs) exhibit strong perceptual and linguistic capabilities yet
struggle with complex visual reasoning tasks that require structured, compositional, and adaptive
inference. Existing approaches either rely on costly inference-time exploration--such as multi-path
or tree-based Chain-of-Thought (CoT) search--or on expensive post-training with large curated CoT
datasets. We propose ReaGEN, a lightweight framework for the adaptive generation of structured
reasoning chains that enhances reasoning without modifying the underlying vision-language model
(VLM). ReaGEN first employs a teacher-guided evolutionary search to collect sample specific CoT
structure, leveraging attention-derived stage importance to capture how information flows across
reasoning stages. These adaptive CoT structures are then used to train a compact generator (GEN)
that learns to refine and improve CoT structures by reflecting on attention feedback from the
reasoning process. At inference, the GEN dynamically produces question-adaptive structured CoTs, and
can be iteratively invoked to refine them based on the VLM's internal state--achieving the
flexibility of deep search with single-path efficiency. Across diverse multimodal reasoning
benchmarks, ReaGEN achieves up to +26 accuracy points over test-time scaling methods while reducing
the average inference-time token usage by 79%, making it a scalable approach for structured
reasoning generation in self-hosted or open-source VLMs with access to internal attention signals.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/1919 - ReaGEN - Adaptive Generation of Structured Chains-of-Thought for Efficient Multimodal Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tian, Ruiqing, Singamsetti, Mohan Sai, Niu, Di, Rashidi, Bahador

