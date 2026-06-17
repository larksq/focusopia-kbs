---
doc_type: short
full_text: sources/2607 - Masked Representation Modeling for Domain-Adaptive Segmentation.md
---

# 2607. Masked Representation Modeling for Domain-Adaptive Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Masked Representation Modeling for Domain-Adaptive Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Masked_Representation_Modeling_for_Domain-Adaptive_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Masked_Representation_Modeling_for_Domain-Adaptive_Segmentation_CVPR_2026_paper.pdf

## Abstract-backed summary

Unsupervised domain adaptation (UDA) for semantic segmentation seeks to transfer models from a
labeled source domain to an unlabeled target domain. While auxiliary self-supervised tasks such as
contrastive learning have enhanced feature discriminability, masked modeling remains underexplored
due to architectural constraints and misaligned objectives. We propose Masked Representation
Modeling (MRM), an auxiliary task that performs representation masking and reconstruction directly
in the latent space. Unlike prior masked modeling methods that reconstruct low-level signals (e.g.,
pixels or visual tokens), MRM targets high-level semantic features, aligning its objective with
segmentation and integrating seamlessly into standard architectures like DeepLab and DAFormer. To
support efficient reconstruction, we design a lightweight auxiliary module, Rebuilder, which is
jointly trained with the segmentation network but removed during inference, introducing zero
test-time overhead. Extensive experiments demonstrate that MRM consistently improves segmentation
performance across diverse architectures and UDA benchmarks. When integrated with four
representative baselines, MRM achieves an average gain of +2.3 mIoU on GTA -> Cityscapes and +2.8
mIoU on Cityscapes -> Synthia, establishing it as a simple, effective, and generalizable strategy
for unsupervised domain-adaptive semantic segmentation.

## Key concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/2607 - Masked Representation Modeling for Domain-Adaptive Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhou, Wenlve, Zhou, Zhiheng, Xian, Tiantao, Zhai, Yikui, Wu, Weibin, MA, Biyun

