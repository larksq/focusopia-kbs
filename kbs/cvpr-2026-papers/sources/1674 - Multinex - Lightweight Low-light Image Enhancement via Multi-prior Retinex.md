---
doc_type: source
venue: CVPR 2026
paper_index: 1674
---

# 1674. Multinex: Lightweight Low-light Image Enhancement via Multi-prior Retinex

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Brateanu_Multinex_Lightweight_Low-light_Image_Enhancement_via_Multi-prior_Retinex_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Brateanu_Multinex_Lightweight_Low-light_Image_Enhancement_via_Multi-prior_Retinex_CVPR_2026_paper.pdf
- Authors: Brateanu, Alexandru, Mu, Tingting, Ancuti, Codruta O., Ancuti, Cosmin
- Local PDF: not downloaded

## Linked summary

- [[summaries/1674 - Multinex - Lightweight Low-light Image Enhancement via Multi-prior Retinex]]

## Concepts

- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/image-fusion|Image Fusion]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/low-light-image-enhancement|Low-Light Image Enhancement]]

## Abstract

Low-light image enhancement (LLIE) aims to restore natural visibility, color fidelity, and
structural detail under severe illumination degradation. State-of-the-art (SOTA) LLIE techniques
often rely on large models and multi-stage training, limiting practicality for edge deployment.
Moreover, their dependence on a single color space introduces instability and visible exposure or
color artifacts.To address these, we propose Multinex, an ultra-lightweight structured framework
that integrates multiple fine-grained representations within a principled Retinex residual
formulation. It decomposes an image into illumination and color prior stacks derived from distinct
analytic representations, and learns to fuse these representations into luminance and reflectance
adjustments required to correct exposure. By prioritizing enhancement over reconstruction and
exploiting lightweight neural operations, Multinex significantly reduces computational cost,
exemplified by its lightweight (45K parameters) and nano (0.7K parameters) versions. Extensive
benchmarks show that all lightweight variants significantly outperform their corresponding
lightweight SOTA models, and reach comparable performance to heavy models. Paper page available at
https://albrateanu.github.io/multinex.

