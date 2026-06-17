---
doc_type: short
full_text: sources/1399 - Rethinking UMM Visual Generation - Masked Modeling for Efficient Image-Only Pre-training.md
---

# 1399. Rethinking UMM Visual Generation: Masked Modeling for Efficient Image-Only Pre-training

**Source type:** CVPR 2026 accepted paper
**Paper title:** Rethinking UMM Visual Generation: Masked Modeling for Efficient Image-Only Pre-training
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_Rethinking_UMM_Visual_Generation_Masked_Modeling_for_Efficient_Image-Only_Pre-training_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_Rethinking_UMM_Visual_Generation_Masked_Modeling_for_Efficient_Image-Only_Pre-training_CVPR_2026_paper.pdf

## Abstract-backed summary

Unified Multimodal Models (UMMs) are often constrained by the pre-training of their visual
generation components, which typically relies on inefficient paradigms and scarce, high-quality
text-image paired data. In this paper, we systematically analyze pre-training recipes for UMM visual
generation and identify these two issues as the major bottlenecks. To address them, we propose
Image-Only Training for UMMs (IOMM), a data-efficient two-stage training framework. The first stage
pre-trains the visual generative component exclusively using abundant unlabeled image-only data,
thereby removing the dependency on paired data for this costly phase. The second stage fine-tunes
the model using a mixture of unlabeled images and a small curated set of text-image pairs, leading
to improved instruction alignment and generative quality. Extensive experiments show that IOMM not
only improves training efficiency but also achieves state-of-the-art (SOTA) performance. For
example, our IOMM-B (3.6B) model was trained from scratch using only about 1050 H800 GPU hours (with
the vast majority, 1000 hours, dedicated to the efficient image-only pre-training stage). It
achieves 0.89 on GenEval and 0.55 on WISE--surpassing strong baselines such as BAGEL-7B (0.82 and
0.55) and BLIP3-o-4B (0.84 and 0.50). Code is available at: https://github.com/LINs-lab/IOMM

## Key concepts

- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1399 - Rethinking UMM Visual Generation - Masked Modeling for Efficient Image-Only Pre-training]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Peng, Xie, Jun, Lin, Tao

