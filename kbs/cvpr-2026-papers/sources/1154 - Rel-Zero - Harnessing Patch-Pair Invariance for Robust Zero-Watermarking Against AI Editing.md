---
doc_type: source
venue: CVPR 2026
paper_index: 1154
---

# 1154. Rel-Zero: Harnessing Patch-Pair Invariance for Robust Zero-Watermarking Against AI Editing

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Rel-Zero_Harnessing_Patch-Pair_Invariance_for_Robust_Zero-Watermarking_Against_AI_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Rel-Zero_Harnessing_Patch-Pair_Invariance_for_Robust_Zero-Watermarking_Against_AI_Editing_CVPR_2026_paper.pdf
- Authors: Chen, Pengzhen, Liu, Yanwei, Gu, Xiaoyan, Chen, Xiaojun, Liu, Wu, Wang, Weiping
- Local PDF: not downloaded

## Linked summary

- [[summaries/1154 - Rel-Zero - Harnessing Patch-Pair Invariance for Robust Zero-Watermarking Against AI Editing]]

## Concepts

- [[concepts/digital-image-forensics|Digital Image Forensics]]
- [[concepts/digital-watermarking|Digital Watermarking]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/watermarking|Watermarking]]

## Abstract

Recent advancements in diffusion-based image editing pose a significant threat to the authenticity
of digital visual content. Traditional embedding-based watermarking methods often introduce
perceptible perturbations to maintain robustness, inevitably compromising visual fidelity.
Meanwhile, existing zero-watermarking approaches, typically relying on global image features,
struggle to withstand sophisticated manipulations. In this work, we uncover a key observation: while
individual image patches undergo substantial alterations during AI-based editing, the relational
distance between patch pairs remains relatively invariant. Leveraging this property, we propose
Relational Zero-Watermarking (Rel-Zero), a novel framework that requires no modification to the
original image but derives a unique zero-watermark from these editing-invariant patch relations. By
grounding the watermark in intrinsic structural consistency rather than absolute appearance,
Rel-Zero provides a non-invasive yet resilient mechanism for content authentication. Extensive
experiments demonstrate that Rel-Zero achieves substantially improved robustness across diverse
editing models and manipulations compared to prior zero-watermarking approaches.

