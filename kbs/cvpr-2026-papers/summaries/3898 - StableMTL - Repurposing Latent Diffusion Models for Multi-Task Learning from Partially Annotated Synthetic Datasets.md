---
doc_type: short
full_text: sources/3898 - StableMTL - Repurposing Latent Diffusion Models for Multi-Task Learning from Partially Annotated Synthetic Datasets.md
---

# 3898. StableMTL: Repurposing Latent Diffusion Models for Multi-Task Learning from Partially Annotated Synthetic Datasets

**Source type:** CVPR 2026 accepted paper
**Paper title:** StableMTL: Repurposing Latent Diffusion Models for Multi-Task Learning from Partially Annotated Synthetic Datasets
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cao_StableMTL_Repurposing_Latent_Diffusion_Models_for_Multi-Task_Learning_from_Partially_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cao_StableMTL_Repurposing_Latent_Diffusion_Models_for_Multi-Task_Learning_from_Partially_CVPR_2026_paper.pdf

## Abstract-backed summary

Multi-task learning for dense prediction is limited by the need for extensive annotation for every
task, although recent works have explored training with partial task labels. Leveraging the
generalization power of diffusion models, we extend the partial learning setup to a zero-shot
setting, training a multi-task model on multiple synthetic datasets, each labeled for only a subset
of tasks. Our method, StableMTL, repurposes an image generator for latent regression. Adapting a
denoising framework with task encoding, task conditioning and a tailored training scheme. Instead of
per-task losses requiring careful balancing, a unified latent loss is adopted, enabling seamless
scaling to more tasks. To encourage inter-task synergy, we introduce a multi-stream model with a
task-attention mechanism that converts N-to-N task interactions into efficient N-to-one attention,
promoting effective cross-task sharing. StableMTL outperforms baselines on 7 tasks across 8
benchmarks.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3898 - StableMTL - Repurposing Latent Diffusion Models for Multi-Task Learning from Partially Annotated Synthetic Datasets]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cao, Anh-Quan, Lopes, Ivan, de Charette, Raoul

