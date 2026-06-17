---
doc_type: short
full_text: sources/1723 - Align While Search - Belief-Guided Exploratory Inference for World-Grounded Embodied Agents.md
---

# 1723. Align While Search: Belief-Guided Exploratory Inference for World-Grounded Embodied Agents

**Source type:** CVPR 2026 accepted paper
**Paper title:** Align While Search: Belief-Guided Exploratory Inference for World-Grounded Embodied Agents
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bae_Align_While_Search_Belief-Guided_Exploratory_Inference_for_World-Grounded_Embodied_Agents_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bae_Align_While_Search_Belief-Guided_Exploratory_Inference_for_World-Grounded_Embodied_Agents_CVPR_2026_paper.pdf

## Abstract-backed summary

In this paper, we propose a test-time adaptive agent that performs exploratory inference through
posterior-guided belief refinement without relying on gradient-based updates or additional training
for LLM agent operating under partial observability. Our agent maintains an external structured
belief over the environment state, iteratively updates it via action-conditioned observations, and
selects actions by maximizing predicted information gain over the belief space. We estimate
information gain using a lightweight LLM-based surrogate and assess world alignment through a novel
reward that quantifies the consistency between posterior belief and ground-truth environment
configuration. Experiments show that our method outperforms inference-time scaling baselines such as
prompt-augmented or retrieval-enhanced LLMs, in aligning with latent world states with significantly
lower integration overhead.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/1723 - Align While Search - Belief-Guided Exploratory Inference for World-Grounded Embodied Agents]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bae, Seohui, Kim, Jeonghye, Sung, Youngchul, Lim, Woohyung

