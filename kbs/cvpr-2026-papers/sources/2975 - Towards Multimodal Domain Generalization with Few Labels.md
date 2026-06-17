---
doc_type: source
venue: CVPR 2026
paper_index: 2975
---

# 2975. Towards Multimodal Domain Generalization with Few Labels

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Towards_Multimodal_Domain_Generalization_with_Few_Labels_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Towards_Multimodal_Domain_Generalization_with_Few_Labels_CVPR_2026_paper.pdf
- Authors: Li, Hongzhao, Dong, Hao, Wan, Hualei, Li, Shupan, Xu, Mingliang, Khan, Muhammad Haris
- Local PDF: not downloaded

## Linked summary

- [[summaries/2975 - Towards Multimodal Domain Generalization with Few Labels]]

## Concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Multimodal models ideally should generalize to unseen domains while remaining data-efficient to
reduce annotation costs. To this end, we introduce and study a new problem, Semi-Supervised
Multimodal Domain Generalization (SSMDG), which aims to learn robust multimodal models from
multi-source data with few labeled samples. We observe that existing approaches fail to address this
setting effectively: multimodal domain generalization methods cannot exploit unlabeled data,
semi-supervised multimodal learning methods ignore domain shifts, and semi-supervised domain
generalization methods are confined to single-modality inputs. To overcome these limitations, we
propose a unified framework featuring three key components: Consensus-Driven Consistency
Regularization, which obtains reliable pseudo-labels through confident fused-unimodal consensus;
Disagreement-Aware Regularization, which effectively utilizes ambiguous non-consensus samples; and
Cross-Modal Prototype Alignment, which enforces domain- and modality-invariant representations while
promoting robustness under missing modalities via cross-modal translation. We further establish the
first SSMDG benchmarks, on which our method consistently outperforms strong baselines in both
standard and missing-modality scenarios. Our benchmarks and code are available at
https://github.com/lihongzhao99/SSMDG.

