---
doc_type: source
venue: CVPR 2026
paper_index: 2530
---

# 2530. What Your Features Reveal: Data-Efficient Black-Box Feature Inversion Attack for Split DNNs

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ren_What_Your_Features_Reveal_Data-Efficient_Black-Box_Feature_Inversion_Attack_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ren_What_Your_Features_Reveal_Data-Efficient_Black-Box_Feature_Inversion_Attack_for_CVPR_2026_paper.pdf
- Authors: Ren, Zhihan, He, Lijun, Liang, Jiaxi, Fu, Xinzhu, Bi, Haixia, Li, Fan
- Local PDF: not downloaded

## Linked summary

- [[summaries/2530 - What Your Features Reveal - Data-Efficient Black-Box Feature Inversion Attack for Split DNNs]]

## Concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Split DNNs enable edge devices by offloading intensive computation to a cloud server, but this
paradigm exposes privacy vulnerabilities, as the intermediate features can be exploited to
reconstruct the private inputs via Feature Inversion Attack (FIA). Existing FIA methods often
produce limited reconstruction quality, making it difficult to assess the true extent of privacy
leakage. To reveal the privacy risk of the leaked features, we introduce FIA-Flow, a black-box FIA
framework that achieves high-fidelity image reconstruction from intermediate features. To exploit
the semantic information within intermediate features, we design a Latent Feature Space Alignment
Module (LFSAM) to bridge the semantic gap between the intermediate feature space and the latent
space. Furthermore, to rectify distributional mismatch, we develop Deterministic Inversion Flow
Matching (DIFM), which projects off-manifold features onto the target manifold with one-step
inference. This decoupled design simplifies learning and enables effective training with few
image-feature pairs. To quantify privacy leakage from a human perspective, we also propose two
metrics based on a large vision-language model. Experiments show that FIA-Flow achieves more
faithful and semantically aligned feature inversion across various models (AlexNet, ResNet, Swin
Transformer, DINO, and YOLO11) and layers, revealing a more severe privacy threat in Split DNNs than
previously recognized.

