---
doc_type: short
full_text: sources/3841 - CaReFlow - Cyclic Adaptive Rectified Flow for Multimodal Fusion.md
---

# 3841. CaReFlow: Cyclic Adaptive Rectified Flow for Multimodal Fusion

**Source type:** CVPR 2026 accepted paper
**Paper title:** CaReFlow: Cyclic Adaptive Rectified Flow for Multimodal Fusion
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mai_CaReFlow_Cyclic_Adaptive_Rectified_Flow_for_Multimodal_Fusion_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mai_CaReFlow_Cyclic_Adaptive_Rectified_Flow_for_Multimodal_Fusion_CVPR_2026_paper.pdf

## Abstract-backed summary

Modality gap significantly restricts the effectiveness of multimodal fusion. Previous methods often
use techniques such as diffusion models and adversarial learning to reduce the modality gap, but
they typically focus on one-to-one alignment without exposing the data points of the source modality
to the global distribution information of the target modality. To this end, leveraging the
characteristic of rectified flow that can map one distribution to another via a straight trajectory,
we extend rectified flow for modality distribution mapping. Specifically, we leverage the
`one-to-many mapping' strategy in rectified flow that allows each data point of the source modality
to observe the overall target distribution. This also alleviates the issue of insufficient paired
data within each sample, enabling a more robust distribution transformation. Moreover, to achieve
more accurate distribution mapping and address the ambiguous flow directions in one-to-many mapping,
we design `adaptive relaxed alignment', enforcing stricter alignment for modality pairs belonging to
the same sample, while applying relaxed mapping for pairs not belonging to the same sample or
category. Additionally, to prevent information loss during distribution mapping, we introduce
`cyclic rectified flow' to ensure the transferred features can be translated back to the original
features, allowing multimodal representations to learn sufficient modality-specific information.
After distribution alignment, our approach achieves very competitive results on multiple tasks of
multimodal affective computing even with a simple fusion method, and visualizations verify that it
can effectively reduce the modality gap.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/image-fusion|Image Fusion]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3841 - CaReFlow - Cyclic Adaptive Rectified Flow for Multimodal Fusion]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mai, Sijie, Han, Shiqin

