---
doc_type: source
venue: CVPR 2026
paper_index: 2811
---

# 2811. RAID: Retrieval-Augmented Anomaly Detection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cai_RAID_Retrieval-Augmented_Anomaly_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cai_RAID_Retrieval-Augmented_Anomaly_Detection_CVPR_2026_paper.pdf
- Authors: Cai, Mingxiu, Zhang, Zhe, Wu, Gaochang, Chai, Tianyou, Zhu, Xiatian
- Local PDF: not downloaded

## Linked summary

- [[summaries/2811 - RAID - Retrieval-Augmented Anomaly Detection]]

## Concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]

## Abstract

Unsupervised Anomaly Detection (UAD) aims to identify abnormal regions by establishing
correspondences between test images and normal templates. Existing methods primarily rely on image
reconstruction or template retrieval but face a fundamental challenge: matching between test images
and normal templates inevitably introduces noise due to intra-class variations, imperfect
correspondences, and limited templates. Observing that Retrieval-Augmented Generation (RAG)
leverages retrieved samples directly in the generation process, we reinterpret UAD through this lens
and introduce RAID, a retrieval-augmented UAD framework designed for noise-resilient anomaly
detection and localization. Unlike standard RAG that enriches context or knowledge, we focus on
using retrieved normal samples to guide noise suppression in anomaly map generation. RAID retrieves
class-, semantic-, and instance-level representations from a hierarchical vector database, forming a
coarse-to-fine pipeline. A matching cost volume correlates the input with retrieved exemplars,
followed by a guided Mixture-of-Experts (MoE) network that leverages the retrieved samples to
adaptively suppress matching noise and produce fine-grained anomaly maps. RAID achieves
state-of-the-art performance across full-shot, few-shot, and multi-dataset settings on MVTec, VisA,
MPDD, and BTAD benchmarks.

