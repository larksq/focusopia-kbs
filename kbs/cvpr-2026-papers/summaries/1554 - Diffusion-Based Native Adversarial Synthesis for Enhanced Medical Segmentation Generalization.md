---
doc_type: short
full_text: sources/1554 - Diffusion-Based Native Adversarial Synthesis for Enhanced Medical Segmentation Generalization.md
---

# 1554. Diffusion-Based Native Adversarial Synthesis for Enhanced Medical Segmentation Generalization

**Source type:** CVPR 2026 accepted paper
**Paper title:** Diffusion-Based Native Adversarial Synthesis for Enhanced Medical Segmentation Generalization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Diffusion-Based_Native_Adversarial_Synthesis_for_Enhanced_Medical_Segmentation_Generalization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Diffusion-Based_Native_Adversarial_Synthesis_for_Enhanced_Medical_Segmentation_Generalization_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion models (DMs) can generate anatomically realistic medical images, offering a compelling
route to improving generalization through synthetic augmentation. Yet high visual realism does not
necessarily translate into improved downstream utility. This work addresses two key questions in
diffusion-driven augmentation. First, what should be synthesized? We show that synthetic
adversariality, namely the expected empirical loss induced by synthetic samples, is a key driver of
generalization. More importantly, only native adversariality, arising from hard examples supported
by the diffusion model distribution, yields consistent gains, whereas artificial adversariality
induced by attack-based perturbations is detrimental. Second, how should such samples be
synthesized? We propose the Adversariality Miner, a lightweight module that optimizes the initial
noise to mine natively adversarial samples without modifying or retraining the diffusion model.
Extensive experiments across diverse diffusion backbones and medical benchmarks confirm the
effectiveness of our approach, establishing a principled path toward diffusion-driven
generalization.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]

## Source note

- [[sources/1554 - Diffusion-Based Native Adversarial Synthesis for Enhanced Medical Segmentation Generalization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Hongyu, Chen, Haipeng, Xu, Zhimin, Yang, Chengxin, Lyu, Yingda

