---
doc_type: source
venue: CVPR 2026
paper_index: 1626
---

# 1626. InTrain: Intrinsic Trainability for Zero-Cost Neural Architecture Search

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_InTrain_Intrinsic_Trainability_for_Zero-Cost_Neural_Architecture_Search_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_InTrain_Intrinsic_Trainability_for_Zero-Cost_Neural_Architecture_Search_CVPR_2026_paper.pdf
- Authors: Zhou, Qinqin, Chen, Fuhai, Wu, Jipeng, Chen, Zhiwei, Hu, Zhikai, Cai, Weiwei
- Local PDF: not downloaded

## Linked summary

- [[summaries/1626 - InTrain - Intrinsic Trainability for Zero-Cost Neural Architecture Search]]

## Concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/adversarial-robustness|Adversarial Robustness]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Abstract

Training-free neural architecture search promises efficient discovery of high-performance networks
without costly training. However, existing zero-cost proxies rely on fragmented heuristics that fail
to capture the fundamental question: what makes an architecture trainable? This paper introduces
Intrinsic Trainability (InTrain), a unified theoretical proxy that formalizes trainability as an
architectural invariant emerging from two synergistic components: geometric capacity and
optimization resilience. We operationalize intrinsic trainability through analysis of neural
information processing. Geometric capacity is quantified via the participation ratio of activation
covariance eigenspectrum, capturing the effective dimensionality of representation manifolds.
Optimization resilience is measured through cumulative gradient health, assessing the robustness of
backpropagation across network depth. InTrain synthesizes these dimensions through a scale-invariant
multiplicative coupling, which we validate is essential for capturing their synergistic,
non-additive relationship. Extensive experiments on standard NAS benchmarks and search spaces
demonstrate that InTrain achieves ranking correlations on par with state-of-the-art ensemble-based
proxies and outperforms other single-metric methods.

