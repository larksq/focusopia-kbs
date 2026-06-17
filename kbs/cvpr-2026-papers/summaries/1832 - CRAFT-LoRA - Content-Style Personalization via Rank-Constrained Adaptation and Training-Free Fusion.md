---
doc_type: short
full_text: sources/1832 - CRAFT-LoRA - Content-Style Personalization via Rank-Constrained Adaptation and Training-Free Fusion.md
---

# 1832. CRAFT-LoRA: Content-Style Personalization via Rank-Constrained Adaptation and Training-Free Fusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** CRAFT-LoRA: Content-Style Personalization via Rank-Constrained Adaptation and Training-Free Fusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_CRAFT-LoRA_Content-Style_Personalization_via_Rank-Constrained_Adaptation_and_Training-Free_Fusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_CRAFT-LoRA_Content-Style_Personalization_via_Rank-Constrained_Adaptation_and_Training-Free_Fusion_CVPR_2026_paper.pdf

## Abstract-backed summary

Personalized image generation requires effectively balancing content fidelity with stylistic
consistency when synthesizing images based on text and reference examples. Low-Rank Adaptation
(LoRA) offers an efficient personalization approach, with potential for precise control through
combining LoRA weights on different concepts. However, existing combination techniques face
persistent challenges: entanglement between content and style representations, insufficient guidance
for controlling elements' influence, and unstable weight fusion that often require additional
training. We address these limitations through CRAFT-LoRA, with complementary components: (1)
rank-constrained backbone fine-tuning that injects low-rank projection residuals to encourage
learning decoupled content and style subspaces; (2) a prompt-guided approach featuring an expert
encoder with specialized branches that enables semantic extension and precise control through
selective adapter aggregation; and (3) a training-free, timestep-dependent classifier-free guidance
scheme that enhances generation stability by strategically adjusting noise predictions across
diffusion steps. Our method significantly improves content-style disentanglement, enables flexible
semantic control over LoRA module combinations, and achieves high-fidelity generation without
additional retraining overhead.

## Key concepts

- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/personalized-image-generation|Personalized Image Generation]]
- [[concepts/subject-driven-image-generation|Subject-Driven Image Generation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1832 - CRAFT-LoRA - Content-Style Personalization via Rank-Constrained Adaptation and Training-Free Fusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Yu, Cai, Yujun, Zhang, Chi

