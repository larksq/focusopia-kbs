---
doc_type: short
full_text: sources/1060 - Perceptual Neural Video Compression with Color Separation and Rank Chain.md
---

# 1060. Perceptual Neural Video Compression with Color Separation and Rank Chain

**Source type:** CVPR 2026 accepted paper
**Paper title:** Perceptual Neural Video Compression with Color Separation and Rank Chain
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liang_Perceptual_Neural_Video_Compression_with_Color_Separation_and_Rank_Chain_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liang_Perceptual_Neural_Video_Compression_with_Color_Separation_and_Rank_Chain_CVPR_2026_paper.pdf

## Abstract-backed summary

Neural video compression (NVC) has achieved significant progress in recent years. The
state-of-the-art (SOTA) NVC schemes, exemplified by the Deep Conditional Video Coding series, have
focused on pursuing higher fidelity (e.g., PSNR), but lack sufficient exploitation of deep networks'
advantages for better perceptual quality. We fill in this gap with two new techniques. First, we
propose a color-separation-based framework, termed PNVC-C, which decouples luminance and chrominance
processing to better align with human visual perception. This framework enables explicit and
adaptive allocation of computation and bitrate budgets between luminance and chrominance components.
Second, within this framework, we introduce the perceptual optimization scheme Rc-GAN, which
leverages a bitrate-based rank chain loss to link variable-rate coding with perceptual quality
ranking, enforcing consistent quality ordering and improving perceptual fidelity. Built upon these
designs, we establish the PNVC-C framework with two variants: PNVC-C-Base, optimized for objective
fidelity, and PNVC-CR, a perceptual variant that applies the Rc-GAN. Experimental results
demonstrate that PNVC-C-Base achieves SOTA objective performance in YUV PSNR, while PNVC-CR attains
SOTA perceptual quality on LPIPS, DISTS, KID, and FID metrics. The source code is released at
https://github.com/lxz-nan/PNVC-CR.

## Key concepts

- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/neural-compression|Neural Compression]]
- [[concepts/neural-video-compression|Neural Video Compression]]
- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/1060 - Perceptual Neural Video Compression with Color Separation and Rank Chain]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liang, Xiongzhuang, Tang, Chuanbo, Li, Zhuoyuan, Li, Li, Liu, Dong

