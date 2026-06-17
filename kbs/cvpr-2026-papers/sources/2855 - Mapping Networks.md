---
doc_type: source
venue: CVPR 2026
paper_index: 2855
---

# 2855. Mapping Networks

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sen_Mapping_Networks_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sen_Mapping_Networks_CVPR_2026_paper.pdf
- Authors: Sen, Lord, Mukherjee, Shyamapada
- Local PDF: not downloaded

## Linked summary

- [[summaries/2855 - Mapping Networks]]

## Concepts

- [[concepts/deepfake-detection|Deepfake Detection]]
- [[concepts/slam|SLAM]]
- [[concepts/synthetic-media-detection|Synthetic Media Detection]]

## Abstract

The escalating parameter counts in modern deep learning models pose a fundamental challenge to
efficient training and resolution of overfitting. We address this by introducing the Mapping
Networks which replace the high dimensional weight space by a compact, trainable latent vector based
on the hypothesis that the trained parameters of large networks reside on smooth, low-dimensional
manifolds. Henceforth, the Mapping Theorem enforced by a dedicated Mapping Loss, shows the existence
of a mapping from this latent space to the target weight space both theoretically and in practice.
Mapping Networks significantly reduce overfitting and achieve comparable to better performance than
target network across complex vision and sequence tasks, including Image Classification, Deepfake
Detection etc., with 99.5%, i.e., around 500x reduction in trainable parameters.

