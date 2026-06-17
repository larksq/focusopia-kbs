---
doc_type: short
full_text: sources/1637 - RAPID - Reusing Attention Sparsity with Inter-step Adaptation for Efficient Video Diffusion.md
---

# 1637. RAPID: Reusing Attention Sparsity with Inter-step Adaptation for Efficient Video Diffusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** RAPID: Reusing Attention Sparsity with Inter-step Adaptation for Efficient Video Diffusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_RAPID_Reusing_Attention_Sparsity_with_Inter-step_Adaptation_for_Efficient_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_RAPID_Reusing_Attention_Sparsity_with_Inter-step_Adaptation_for_Efficient_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

The prohibitive cost of 3D attention hinders high-quality video generation with diffusion models.
Existing sparse attention methods either lack content adaptivity (static) or incur excessive
overhead from per-step recalculation (dynamic). Our work challenges the necessity of this trade-off,
based on a twofold empirical discovery: (1) attention patterns in video diffusion exhibit strong
temporal stability, and (2) the requisite computational density progressively decays. This insight
motivates RAPID, a framework that performs a one-shot attention block importance estimation early in
the generation process. The resulting scores and high-fidelity sparse mask are then cached for
efficient reuse, eliminating recalculation overhead. The cached scores also enable an optional,
multi-stage adaptive pruning (Turbo mode) for maximum acceleration. On leading models like
Wan2.1-14B and HunyuanVideo, our high-fidelity configuration surpasses all baselines across key
quality metrics (PSNR, SSIM, LPIPS) under a controlled compute budget. Concurrently, its Turbo mode
achieves speedups of up to 1.79x on Wan2.1-14B and 2.01x on HunyuanVideo while maintaining strong
visual quality.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1637 - RAPID - Reusing Attention Sparsity with Inter-step Adaptation for Efficient Video Diffusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lin, Shangran, Lu, Lu, Chen, Jian, Liu, Qiang

