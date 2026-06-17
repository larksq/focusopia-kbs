---
doc_type: short
full_text: sources/0912 - Tri-Subspaces Disentanglement for Multimodal Sentiment Analysis.md
---

# 0912. Tri-Subspaces Disentanglement for Multimodal Sentiment Analysis

**Source type:** CVPR 2026 accepted paper
**Paper title:** Tri-Subspaces Disentanglement for Multimodal Sentiment Analysis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Meng_Tri-Subspaces_Disentanglement_for_Multimodal_Sentiment_Analysis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Meng_Tri-Subspaces_Disentanglement_for_Multimodal_Sentiment_Analysis_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal Sentiment Analysis (MSA) integrates language, visual, and acoustic modalities to infer
human sentiment. Most existing methods either focus on globally shared representations or
modality-specific features, while overlooking signals that are shared only by certain modality
pairs. This limits the expressiveness and discriminative power of multimodal representations. To
address this limitation, we propose a Tri-Subspace Disentanglement (TSD) framework that explicitly
factorizes features into three complementary subspaces: a common subspace capturing global
consistency, submodally-shared subspaces modeling pairwise cross-modal synergies, and private
subspaces preserving modality-specific cues. To keep these subspaces pure and independent, we
introduce a decoupling supervisor together with structured regularization losses. We further design
a Subspace-Aware Cross-Attention (SACA) fusion module that adaptively models and integrates
information from the three subspaces to obtain richer and more robust representations. Experiments
on CMU-MOSI and CMU-MOSEI demonstrate that TSD achieves state-of-the-art performance across all key
metrics, reaching 0.691 MAE on CMU-MOSI and 54.6% Acc-7 on CMU-MOSEI under the unaligned setting,
and also transfers well to multimodal intent recognition tasks. Ablation studies confirm that
tri-subspaces disentanglement and SACA jointly enhance the modeling of multi-granular cross-modal
sentiment cues.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0912 - Tri-Subspaces Disentanglement for Multimodal Sentiment Analysis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Meng, Chunlei, Luo, Jiabin, Yan, Zhenglin, Yu, Zhenyu, Fu, Rong, Gan, Zhongxue, Ouyang, Chun

