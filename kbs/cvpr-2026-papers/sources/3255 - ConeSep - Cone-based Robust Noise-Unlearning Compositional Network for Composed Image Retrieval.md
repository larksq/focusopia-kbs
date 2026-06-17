---
doc_type: source
venue: CVPR 2026
paper_index: 3255
---

# 3255. ConeSep: Cone-based Robust Noise-Unlearning Compositional Network for Composed Image Retrieval

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_ConeSep_Cone-based_Robust_Noise-Unlearning_Compositional_Network_for_Composed_Image_Retrieval_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_ConeSep_Cone-based_Robust_Noise-Unlearning_Compositional_Network_for_Composed_Image_Retrieval_CVPR_2026_paper.pdf
- Authors: Li, Zixu, Hu, Yupeng, Chen, Zhiwei, Zhang, Mingyu, Fu, Zhiheng, Nie, Liqiang
- Local PDF: not downloaded

## Linked summary

- [[summaries/3255 - ConeSep - Cone-based Robust Noise-Unlearning Compositional Network for Composed Image Retrieval]]

## Concepts

- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]

## Abstract

The Composed Image Retrieval (CIR) task provides a flexible retrieval paradigm via a reference image
and modification text, but it heavily relies on expensive and error-prone triplet annotations. This
paper systematically investigates the Noisy Triplet Correspondence (NTC) problem introduced by
annotations. We find that NTC noise, particularly "hard noise" (i.e., the reference and target
images are highly similar but the modification text is incorrect), poses a unique challenge to
existing Noise Correspondence Learning (NCL) methods because it breaks the traditional "small loss
hypothesis". We identify and elucidate three key, yet overlooked, challenges in the NTC task, namely
(C1) Modality Suppression, (C2) Negative Anchor Deficiency, and (C3) Unlearning Backlash. To address
these challenges, we propose a Cone-based robuSt noisE-unlearning comPositional network (ConeSep).
Specifically, we first propose Geometric Fidelity Quantization, theoretically establishing and
practically estimating a noise boundary to precisely locate noisy correspondence. Next, we introduce
Negative Boundary Learning, which learns a "diagonal negative combination" for each query as its
explicit semantic opposite-anchor in the embedding space. Finally, we design Boundary-based Targeted
Unlearning, which models the noisy correction process as an optimal transport problem, elegantly
avoiding Unlearning Backlash. Extensive experiments on benchmark datasets (FashionIQ and CIRR)
demonstrate that ConeSep significantly outperforms current state-of-the-art methods, which fully
demonstrates the effectiveness and robustness of our method.

