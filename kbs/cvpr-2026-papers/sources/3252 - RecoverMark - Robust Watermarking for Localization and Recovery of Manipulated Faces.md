---
doc_type: source
venue: CVPR 2026
paper_index: 3252
---

# 3252. RecoverMark: Robust Watermarking for Localization and Recovery of Manipulated Faces

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/An_RecoverMark_Robust_Watermarking_for_Localization_and_Recovery_of_Manipulated_Faces_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/An_RecoverMark_Robust_Watermarking_for_Localization_and_Recovery_of_Manipulated_Faces_CVPR_2026_paper.pdf
- Authors: An, Haonan, Ye, Xiaohui, Hua, Guang, Tao, Yihang, Cao, Hangcheng, Yu, Xiangyu, Fang, Yuguang
- Local PDF: not downloaded

## Linked summary

- [[summaries/3252 - RecoverMark - Robust Watermarking for Localization and Recovery of Manipulated Faces]]

## Concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/digital-watermarking|Digital Watermarking]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/watermarking|Watermarking]]

## Abstract

The proliferation of AI-generated content (AIGC) has facilitated sophisticated face manipulation,
severely undermining visual integrity and posing unprecedented challenges to intellectual property
(IP). In response, a common proactive defense leverages fragile watermarks to detect, localize, or
even recover manipulated regions. However, these methods always assume an adversary unaware of the
embedded watermark, overlooking their inherent vulnerability to watermark removal attacks.
Furthermore, this fragility is exacerbated in the commonly used dual-watermark strategy that adds a
robust watermark for image ownership verification, where mutual interference and limited embedding
capacity reduce the fragile watermark's effectiveness.To address the gap, we propose RecoverMark, a
watermarking framework that achieves robust manipulation localization, content recovery, and
ownership verification simultaneously. Our key insight is twofold. First, we exploit a critical
real-world constraint: an adversary must preserve the background's semantic consistency to avoid
visual detection, even if they apply global, imperceptible watermark removal attacks. Second, using
the image's own content (face, in this paper) as the watermark enhances extraction robustness. Based
on these insights, RecoverMark treats the protected face content itself as the watermark and embeds
it into the surrounding background. By designing a robust two-stage training paradigm with carefully
crafted distortion layers that simulate comprehensive potential attacks and a progressive training
strategy, RecoverMark achieves a robust watermark embedding in no fragile manner for image
manipulation localization, recovery, and image IP protection simultaneously. Extensive experiments
demonstrate the proposed RecoverMark's robustness against both seen and unseen attacks and its
generalizability to in-distribution (ID) and out-of-distribution (OOD) data.

