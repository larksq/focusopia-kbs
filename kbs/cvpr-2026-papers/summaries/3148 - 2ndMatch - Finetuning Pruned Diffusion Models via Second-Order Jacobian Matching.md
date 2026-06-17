---
doc_type: short
full_text: sources/3148 - 2ndMatch - Finetuning Pruned Diffusion Models via Second-Order Jacobian Matching.md
---

# 3148. 2ndMatch: Finetuning Pruned Diffusion Models via Second-Order Jacobian Matching

**Source type:** CVPR 2026 accepted paper
**Paper title:** 2ndMatch: Finetuning Pruned Diffusion Models via Second-Order Jacobian Matching
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_2ndMatch_Finetuning_Pruned_Diffusion_Models_via_Second-Order_Jacobian_Matching_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_2ndMatch_Finetuning_Pruned_Diffusion_Models_via_Second-Order_Jacobian_Matching_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models achieve remarkable performance across diverse generative tasks in computer vision,
but their high computational cost remains a major barrier to deployment. Model pruning offers a
promising way to reduce inference cost and enable lightweight models. However, pruning leads to
quality drop due to reduced capacity. A key limitation of existing pruning approaches is that pruned
models are finetuned using the same objective as the dense model (denoising score matching). Since
the dense model is accessible during finetuning, it warrants a more effective approach for knowledge
transfer from the dense to the pruned model. Motivated by this, we propose 2ndMatch(2ndM), a
general-purpose finetuning framework that introduces a 2nd-order Jacobian (J^ \top J) Matching loss
inspired by Finite-Time Lyapunov Exponents. 2ndM teaches the pruned model to mimic the sensitivity
of the dense teacher, i.e., how to respond to small perturbations over time, through scalable random
projections. The framework is architecture-agnostic and applies to both U-Net- and Transformer-based
diffusion models. Experiments on CIFAR-10, CelebA, LSUN, ImageNet, and MSCOCO demonstrate that 2ndM
reduces the performance gap between pruned and dense models, substantially improving output quality.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3148 - 2ndMatch - Finetuning Pruned Diffusion Models via Second-Order Jacobian Matching]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zheng, Caleb, Shlizerman, Eli

