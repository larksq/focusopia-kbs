---
doc_type: short
full_text: sources/2327 - Towards an Incremental Unified Multimodal Anomaly Detection - Augmenting Multimodal Denoising From an Information Bottleneck Perspective.md
---

# 2327. Towards an Incremental Unified Multimodal Anomaly Detection: Augmenting Multimodal Denoising From an Information Bottleneck Perspective

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards an Incremental Unified Multimodal Anomaly Detection: Augmenting Multimodal Denoising From an Information Bottleneck Perspective
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Long_Towards_an_Incremental_Unified_Multimodal_Anomaly_Detection_Augmenting_Multimodal_Denoising_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Long_Towards_an_Incremental_Unified_Multimodal_Anomaly_Detection_Augmenting_Multimodal_Denoising_CVPR_2026_paper.pdf

## Abstract-backed summary

The quest for incremental unified multimodal anomaly detection seeks to empower a single model with
the ability to systematically detect anomalies across all categories and support incremental
learning to accommodate emerging objects/categories. Central to this pursuit is resolving the
catastrophic forgetting dilemma, which involves acquiring new knowledge while preserving prior
learned knowledge. Despite some efforts to address this dilemma, a key oversight persists: ignoring
the potential impact of spurious and redundant features on catastrophic forgetting. In this paper,
we delve into the negative effect of spurious and redundant features on this dilemma in incremental
unified frameworks, and reveal that under similar conditions, the multimodal framework developed by
naive aggregation of unimodal architectures is more prone to forgetting. To address this issue, we
introduce a novel denoising framework called IB-IUMAD, which exploits the complementary benefits of
the Mamba decoder and information bottleneck fusion module: the former dedicated to disentangle
inter-object feature coupling, preventing spurious feature interference between objects; the latter
serves to filter out redundant features from the fused features, thus explicitly preserving
discriminative information. A series of theoretical analyses and experiments on MVTec 3D-AD and
Eyecandies datasets demonstrates the effectiveness and competitive performance of IB-IUMAD. Code
Link.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/continual-learning|Continual Learning]]
- [[concepts/incremental-object-detection|Incremental Object Detection]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Source note

- [[sources/2327 - Towards an Incremental Unified Multimodal Anomaly Detection - Augmenting Multimodal Denoising From an Information Bottleneck Perspective]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Long, Kaifang, Ma, Lianbo, Liu, Jiaqi, Liu, Liming, Xie, Guoyang

