---
doc_type: short
full_text: sources/1473 - ParaUni - Enhance Generation in Unified Multimodal Model with Reinforcement-driven Hierarchical Parallel Information Interaction.md
---

# 1473. ParaUni: Enhance Generation in Unified Multimodal Model with Reinforcement-driven Hierarchical Parallel Information Interaction

**Source type:** CVPR 2026 accepted paper
**Paper title:** ParaUni: Enhance Generation in Unified Multimodal Model with Reinforcement-driven Hierarchical Parallel Information Interaction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tan_ParaUni_Enhance_Generation_in_Unified_Multimodal_Model_with_Reinforcement-driven_Hierarchical_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tan_ParaUni_Enhance_Generation_in_Unified_Multimodal_Model_with_Reinforcement-driven_Hierarchical_CVPR_2026_paper.pdf

## Abstract-backed summary

Unified multimodal models significantly improve visual generation by combining vision-language
models (VLMs) with diffusion models. However, existing methods struggle to fully balance sufficient
interaction and flexible implementation due to vast representation difference. Considering abundant
and hierarchical information in VLM's layers from low-level details to high-level semantics, we
propose ParaUni. It extracts features from variants VLM's layers in a Parallel way for comprehensive
information interaction and retains a flexible separation architecture to enhance generation in
Unified multimodal model. Concretely, visual features from all VLM's layers are fed in parallel into
a Layer Integration Module (LIM), which efficiently integrates fine-grained details and semantic
abstractions and provides the fused representation as a condition to the diffusion model. To further
enhance performance, we reveal that these hierarchical layers respond unequally to different rewards
in Reinforcement Learning (RL). Crucially, we design a Layer-wise Dynamic Adjustment Mechanism
(LDAM) to facilitate multiple reward improvements that aligns the hierarchical properties of these
layers using RL. Extensive experiments show ParaUni leverages complementary multi-layer features to
substantially improve generation quality and shows strong potential for multiple reward advances
during RL stages.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1473 - ParaUni - Enhance Generation in Unified Multimodal Model with Reinforcement-driven Hierarchical Parallel Information Interaction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tan, Jiangtong, Liu, Lin, Huang, Jie, Zhang, Xiaopeng, Tian, Qi, Zhao, Feng

