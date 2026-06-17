---
doc_type: short
full_text: sources/3354 - Stronger Normalization-Free Transformers.md
---

# 3354. Stronger Normalization-Free Transformers

**Source type:** CVPR 2026 accepted paper
**Paper title:** Stronger Normalization-Free Transformers
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Stronger_Normalization-Free_Transformers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Stronger_Normalization-Free_Transformers_CVPR_2026_paper.pdf

## Abstract-backed summary

Although normalization layers have long been viewed as indispensable components of deep learning
architectures, the recent introduction of Dynamic Tanh (DyT) has demonstrated that alternatives are
possible. The point-wise function DyT constrains extreme values for stable convergence and reaches
normalization-level performance; this work seeks further for function designs that can surpass it.
We first study how the intrinsic properties of point-wise functions influence training and
performance. Building on these findings, we conduct a large-scale search for a more effective
function design. Through this exploration, we introduce \mathrm Derf (x) = \mathrm erf (\alpha x +
s), where \mathrm erf (x) is the rescaled Gaussian cumulative distribution function, and identify it
as the most performant design. Derf outperforms LayerNorm, RMSNorm, and DyT across a wide range of
domains, including visual recognition and generation, speech representation, and DNA sequence
modeling. Our analysis also suggests that the performance gains of Derf largely stem from its
improved generalization rather than stronger fitting capacity. Its simplicity and stronger
performance make Derf a practical choice for normalization-free Transformer architectures.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3354 - Stronger Normalization-Free Transformers]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Mingzhi, Lu, Taiming, Zhu, Jiachen, Sun, Mingjie, Liu, Zhuang

