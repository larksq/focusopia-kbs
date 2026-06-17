---
doc_type: short
full_text: sources/0316 - Zero-Shot Image Denoising via Hybrid Prior-Guided Pseudo Sample Generation.md
---

# 0316. Zero-Shot Image Denoising via Hybrid Prior-Guided Pseudo Sample Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Zero-Shot Image Denoising via Hybrid Prior-Guided Pseudo Sample Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_Zero-Shot_Image_Denoising_via_Hybrid_Prior-Guided_Pseudo_Sample_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_Zero-Shot_Image_Denoising_via_Hybrid_Prior-Guided_Pseudo_Sample_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Zero-shot image denoising has gained prominence in recent years, as it inherently relies on the
intrinsic priors of images rather than learning from external data. Nevertheless, most existing
methods either fail to fully exploit global priors, or do not properly preserve the fine-grained
details governed by local priors. In this work, we propose a novel framework of pseudo sample
generation for zero-shot denoising guided by local and global image priors. Specifically, we propose
a well-crafted down-sampler based on gradient merging and grouping within a small window to generate
down-sampled samples by exploiting spatial locality. Meanwhile, a global random sampler conditioned
on a Gaussian distribution is devised to incorporate the nonlocal self-similarity of natural images.
These two samplers build a new paradigm of pseudo sample generation powered by both local and global
priors, which is termed as Zero-Shot Hybrid Prior-guided Denoising (ZS-HPD). Considering that noise
is more likely to affect high-frequency details, we also present a simple yet effective loss that
works in the Fourier domain and applies discriminative weights to distinct spectral bands. Numerous
experiments on benchmark datasets have demonstrated the superiority of our ZS-HPD over existing
advanced methods. The code of our ZS-HPD will be available at here.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0316 - Zero-Shot Image Denoising via Hybrid Prior-Guided Pseudo Sample Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Xiaole, Pang, Qingsong, Zhang, Xiaobo, Xu, Xun, Gong, Xun, Yang, Yan, Li, Tianrui

