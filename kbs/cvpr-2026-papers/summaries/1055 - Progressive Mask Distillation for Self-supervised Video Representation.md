---
doc_type: short
full_text: sources/1055 - Progressive Mask Distillation for Self-supervised Video Representation.md
---

# 1055. Progressive Mask Distillation for Self-supervised Video Representation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Progressive Mask Distillation for Self-supervised Video Representation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_Progressive_Mask_Distillation_for_Self-supervised_Video_Representation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Progressive_Mask_Distillation_for_Self-supervised_Video_Representation_CVPR_2026_paper.pdf

## Abstract-backed summary

Masked visual modeling is a self-supervised learning task that does not use visual annotations. It
aims to learn discriminative representations via a mask-reconstruction task. A single mask ratio in
reconstruction may fail to capture complex semantics, which motivates dynamic masking strategies. In
this work, we propose Progressive Mask Distillation (PMD), which utilizes dynamic mask ratios to
facilitate progressive semantic learning from easy to hard. PMD integrates three key components: a
progressive student distiller, a difficulty-aware region enhancer, and a cross-layer feature
aligner. First, to capture dynamic visual semantics, we design a progressive student distiller that
trains multiple student models with progressively increasing mask ratios. The early-phase student
(with a low mask ratio) learns easy, low-level semantics from more visible tokens. This learned
knowledge then guides the next-phase student (with a higher mask ratio) to capture hard, high-level
semantics from fewer visible tokens. This progressive distillation mechanism enhances detail
reconstruction at a high mask ratio. Second, to alleviate insufficient learning of semantic regions,
we design a difficulty-aware region enhancer. We first smooth the region reconstruction loss to
reduce large fluctuations across training epochs. The smoothed loss is then used to learn
region-level weights, prioritizing accurate learning of regions with large reconstruction losses.
Third, to further bridge the semantic gap across network layers, we design cross-layer feature
alignment. This module aligns features across shallow, middle, and deep encoder layers, ensuring
that shallow-layer features incorporate semantic information from deeper layers. Extensive
experiments demonstrate that our method achieves state-of-the-art performance on the
Something-Something V2, Kinetics-400, UCF-101, and HMDB-51 datasets.

## Key concepts

- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/video-representation-learning|Video Representation Learning]]

## Source note

- [[sources/1055 - Progressive Mask Distillation for Self-supervised Video Representation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Kewei, Liang, Chong, Xie, Zhao, Guo, Dan

