---
doc_type: source
venue: CVPR 2026
paper_index: 61
---

# 0061. Fine-VAD: Towards Fine-Grained Video Anomaly Detection via Progressive Cross-Granularity Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Fine-VAD_Towards_Fine-Grained_Video_Anomaly_Detection_via_Progressive_Cross-Granularity_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Fine-VAD_Towards_Fine-Grained_Video_Anomaly_Detection_via_Progressive_Cross-Granularity_Learning_CVPR_2026_paper.pdf
- Authors: Zhang, Menghao, Zhu, Yiyan, Ren, Pengfei, Sun, Haifeng, Qi, Qi, Zhuang, Zirui, Wang, Huazheng, Zhang, Lei, Liao, Jianxin, Wang, Jingyu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0061 - Fine-VAD - Towards Fine-Grained Video Anomaly Detection via Progressive Cross-Granularity Learning]]

## Concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/video-anomaly-detection|Video Anomaly Detection]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Abstract

In this paper, we explore video anomaly detection (VAD) from a fine-grained perspective, which aims
not only to detect anomalous events but also to identify their specific categories. Due to the
limited number of examples per category, existing methods either fail to handle intra-class
variation across diverse contexts or struggle with inter-class confusion caused by shared visual
primitives. To address these challenges, we propose a progressive cross-granularity learning
paradigm that leverages coarse- and fine-grained labels in a complementary manner to progressively
refine representations from generic anomaly patterns to category-specific semantics. Building on
this paradigm, we develop Fine-VAD, a progressive alignment framework that aligns video features
with supervision signals at multiple granularities. Extensive experiments on two benchmark datasets
demonstrate that Fine-VAD achieves up to 47.7% relative improvement in fine-grained anomaly
classification. Notably, our paradigm generalizes well across diverse model architectures, offering
an adaptable and effective solution for real-world fine-grained VAD.

