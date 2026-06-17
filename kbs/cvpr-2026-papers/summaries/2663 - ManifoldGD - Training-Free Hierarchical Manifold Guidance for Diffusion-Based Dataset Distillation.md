---
doc_type: short
full_text: sources/2663 - ManifoldGD - Training-Free Hierarchical Manifold Guidance for Diffusion-Based Dataset Distillation.md
---

# 2663. ManifoldGD: Training-Free Hierarchical Manifold Guidance for Diffusion-Based Dataset Distillation

**Source type:** CVPR 2026 accepted paper
**Paper title:** ManifoldGD: Training-Free Hierarchical Manifold Guidance for Diffusion-Based Dataset Distillation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Roy_ManifoldGD_Training-Free_Hierarchical_Manifold_Guidance_for_Diffusion-Based_Dataset_Distillation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Roy_ManifoldGD_Training-Free_Hierarchical_Manifold_Guidance_for_Diffusion-Based_Dataset_Distillation_CVPR_2026_paper.pdf

## Abstract-backed summary

In recent times, large datasets hinder efficient model training while also containing redundant
concepts. Dataset distillation aims to synthesize compact datasets that preserve the knowledge of
large-scale training sets while drastically reducing storage and computation. Recent advances in
diffusion models have enabled training-free distillation by leveraging pre-trained generative
priors; however, existing guidance strategies remain limited. Current score-based methods either
perform unguided denoising or rely on simple mode-based guidance toward instance prototype centroids
(IPC centroids), which often are rudimentary and suboptimal. We propose Manifold-Guided Distillation
(ManifoldGD), a training-free diffusion-based framework that integrates manifold consistent guidance
at every denoising timestep. Our method employs IPCs computed via a hierarchical, divisive
clustering of VAE latent features--yielding a multi-scale coreset of IPCs that captures both coarse
semantic modes and fine intra-class variability. Using a local neighborhood of the extracted IPC
centroids, we create the latent manifold for each diffusion denoising timestep. At each denoising
step, we project the mode-alignment vector onto the local tangent space of the estimated latent
manifold, thus constraining the generation trajectory to remain manifold-faithful while preserving
semantic consistency. This formulation improves representativeness, diversity, and image fidelity
without requiring any model retraining. Empirical results demonstrate consistent gains over existing
training-free and training-based baselines in terms of FID, l_2 distance among real and synthetic
dataset embeddings, and classification accuracy, establishing ManifoldGD as the first geometry-aware
training-free data distillation framework.

## Key concepts

- [[concepts/dataset-distillation|Dataset Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2663 - ManifoldGD - Training-Free Hierarchical Manifold Guidance for Diffusion-Based Dataset Distillation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Roy, Ayush, Lee, Wei-Yang Alex, Chakraborty, Rudrasis, Lokhande, Vishnu Suresh

