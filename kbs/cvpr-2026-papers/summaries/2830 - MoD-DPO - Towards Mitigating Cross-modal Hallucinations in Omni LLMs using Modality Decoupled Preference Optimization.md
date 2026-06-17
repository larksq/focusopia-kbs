---
doc_type: short
full_text: sources/2830 - MoD-DPO - Towards Mitigating Cross-modal Hallucinations in Omni LLMs using Modality Decoupled Preference Optimization.md
---

# 2830. MoD-DPO: Towards Mitigating Cross-modal Hallucinations in Omni LLMs using Modality Decoupled Preference Optimization

**Source type:** CVPR 2026 accepted paper
**Paper title:** MoD-DPO: Towards Mitigating Cross-modal Hallucinations in Omni LLMs using Modality Decoupled Preference Optimization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chaubey_MoD-DPO_Towards_Mitigating_Cross-modal_Hallucinations_in_Omni_LLMs_using_Modality_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chaubey_MoD-DPO_Towards_Mitigating_Cross-modal_Hallucinations_in_Omni_LLMs_using_Modality_CVPR_2026_paper.pdf

## Abstract-backed summary

Omni-modal large language models (omni LLMs) have recently achieved strong performance across
audiovisual understanding tasks, yet they remain highly susceptible to cross-modal hallucinations
arising from spurious correlations and dominant language priors. In this work, we propose
Modality-Decoupled Direct Preference Optimization (MoD-DPO), a simple and effective framework for
improving modality grounding in omni LLMs. MoD-DPO introduces modality-aware regularization terms
that explicitly enforce invariance to corruptions in irrelevant modalities and sensitivity to
perturbations in relevant modalities, thereby reducing unintended cross-modal interactions. To
further mitigate over-reliance on textual priors, we incorporate a language-prior debiasing penalty
that discourages hallucination-prone text-only responses. Extensive experiments across multiple
audio-visual hallucination benchmarks demonstrate that MoD-DPO consistently improves perception
accuracy and hallucination resistance, outperforming previous preference optimization baselines
under similar training budgets. Our findings underscore the importance of modality-faithful
alignment and demonstrate a scalable path toward more reliable and resilient multimodal foundation
models.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/preference-optimization|Preference Optimization]]

## Source note

- [[sources/2830 - MoD-DPO - Towards Mitigating Cross-modal Hallucinations in Omni LLMs using Modality Decoupled Preference Optimization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chaubey, Ashutosh, Pang, Jiacheng, Soleymani, Mohammad

