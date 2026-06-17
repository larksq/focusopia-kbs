---
doc_type: short
full_text: sources/1745 - DPGF-Net - Dual-Prior Guided Fusion Network for Joint Assessment of Perceptual Quality and Semantic Consistency in AI-Generated Images.md
---

# 1745. DPGF-Net: Dual-Prior Guided Fusion Network for Joint Assessment of Perceptual Quality and Semantic Consistency in AI-Generated Images

**Source type:** CVPR 2026 accepted paper
**Paper title:** DPGF-Net: Dual-Prior Guided Fusion Network for Joint Assessment of Perceptual Quality and Semantic Consistency in AI-Generated Images
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_DPGF-Net_Dual-Prior_Guided_Fusion_Network_for_Joint_Assessment_of_Perceptual_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_DPGF-Net_Dual-Prior_Guided_Fusion_Network_for_Joint_Assessment_of_Perceptual_CVPR_2026_paper.pdf

## Abstract-backed summary

The development of AI-generated technology requires effective image quality assessment (AGIQA)
methods to jointly evaluate visual quality and text-content alignment, ensuring that the generated
content is both visually appealing and faithful to the user's instructions. Nevertheless, visual
degradation and text-content misalignment often coincide, and it is difficult to tell whether a bad
subjective evaluation arises from prompt noncompliance or rendering artifacts. As such,
disentangling image content and rendering distortions is vital. We propose the dual-prior guided
fusion network (DPGF-Net), which leverages image-side priors to disentangle distortions from content
and combines them with text-side prompt templates to simulate their interactions, to address this
issue. DPGF-Net employs a local text-conditioned aggregation branch to highlight semantically
relevant and quality-sensitive regions in conjunction with a global modulation branch that captures
holistic perceptual characteristics. Finally, adaptive fusion produces a single score. Experiments
on three AGIQA datasets demonstrate that our method is highly correlated with human judgments, with
lower prediction error and stable evaluation behavior. The source code is available at
https://github.com/leeto221/AGIQA.

## Key concepts

- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/neural-compression|Neural Compression]]

## Source note

- [[sources/1745 - DPGF-Net - Dual-Prior Guided Fusion Network for Joint Assessment of Perceptual Quality and Semantic Consistency in AI-Generated Images]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Tao, Liao, Xingran, Zhou, Mingliang

