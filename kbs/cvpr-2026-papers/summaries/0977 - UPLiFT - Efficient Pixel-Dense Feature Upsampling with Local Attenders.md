---
doc_type: short
full_text: sources/0977 - UPLiFT - Efficient Pixel-Dense Feature Upsampling with Local Attenders.md
---

# 0977. UPLiFT: Efficient Pixel-Dense Feature Upsampling with Local Attenders

**Source type:** CVPR 2026 accepted paper
**Paper title:** UPLiFT: Efficient Pixel-Dense Feature Upsampling with Local Attenders
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Walmer_UPLiFT_Efficient_Pixel-Dense_Feature_Upsampling_with_Local_Attenders_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Walmer_UPLiFT_Efficient_Pixel-Dense_Feature_Upsampling_with_Local_Attenders_CVPR_2026_paper.pdf

## Abstract-backed summary

The space of task-agnostic feature upsampling has emerged as a promising area of research to
efficiently create denser features from pre-trained visual backbones. These methods act as a
shortcut to achieve dense features for a fraction of the cost by learning to map low-resolution
features to high-resolution versions. While early works in this space used iterative upsampling
approaches, more recent works have switched to cross-attention-based methods, which risk falling
into the same efficiency scaling problems of the backbones they are upsampling. In this work, we
demonstrate that iterative upsampling methods can still compete with cross-attention-based methods;
moreover, they can achieve state-of-the-art performance with lower inference costs. We propose
UPLiFT, an architecture for Universal Pixel-dense Lightweight Feature Transforms. We also propose an
efficient Local Attender operator to overcome the limitations of prior iterative feature upsampling
methods. This operator uses an alternative attentional pooling formulation defined fully locally. We
show that our Local Attender allows UPLiFT to maintain stable features throughout upsampling,
enabling state-of-the-art performance with lower inference costs than existing pixel-dense feature
upsamplers. In addition, we apply UPLiFT to generative downstream tasks and show that it achieves
competitive performance with state-of-the-art Coupled Flow Matching models for VAE feature
upsampling. Altogether, UPLiFT offers a versatile and efficient approach to creating denser
features.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]

## Source note

- [[sources/0977 - UPLiFT - Efficient Pixel-Dense Feature Upsampling with Local Attenders]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Walmer, Matthew, Suri, Saksham, Aggarwal, Anirud, Shrivastava, Abhinav

