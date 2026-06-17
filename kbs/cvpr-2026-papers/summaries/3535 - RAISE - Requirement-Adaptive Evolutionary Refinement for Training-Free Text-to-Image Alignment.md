---
doc_type: short
full_text: sources/3535 - RAISE - Requirement-Adaptive Evolutionary Refinement for Training-Free Text-to-Image Alignment.md
---

# 3535. RAISE: Requirement-Adaptive Evolutionary Refinement for Training-Free Text-to-Image Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** RAISE: Requirement-Adaptive Evolutionary Refinement for Training-Free Text-to-Image Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_RAISE_Requirement-Adaptive_Evolutionary_Refinement_for_Training-Free_Text-to-Image_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_RAISE_Requirement-Adaptive_Evolutionary_Refinement_for_Training-Free_Text-to-Image_Alignment_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent text-to-image (T2I) diffusion models achieve remarkable realism, yet faithful prompt-image
alignment remains challenging, particularly for complex prompts with multiple objects, relations,
and fine-grained attributes. Existing training-free inference-time scaling methods rely on fixed
iteration budgets that cannot adapt to prompt difficulty, while reflection-tuned models require
carefully curated reflection datasets and extensive joint fine-tuning of diffusion and
vision-language models, often overfitting to reflection paths data and lacking transferability
across models. We introduce RAISE (Requirement-Adaptive Self-Improving Evolution), a training-free,
requirement-driven evolutionary framework for adaptive T2I generation. RAISE formulates image
generation as a requirement-driven adaptive scaling process, evolving a population of candidates at
inference time through a diverse set of refinement actions--including prompt rewriting, noise
resampling, and instructional editing. Each generation is verified against a structured checklist of
requirements, enabling the system to dynamically identify unsatisfied items and allocate further
computation only where needed. This achieves adaptive test-time scaling that aligns computational
effort with semantic query complexity. On GenEval and DrawBench, RAISE attains state-of-the-art
alignment (0.94 overall GenEval) while incurring fewer generated samples (reduced by 30-40%) and VLM
calls (reduced by 80%) than prior scaling and reflection-tuned baselines, demonstrating efficient,
generalizable, and model-agnostic multi-round self-improvement. Code is available at
https://github.com/LiyaoJiang1998/RAISE.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3535 - RAISE - Requirement-Adaptive Evolutionary Refinement for Training-Free Text-to-Image Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiang, Liyao, Chen, Ruichen, Gao, Chao, Niu, Di

