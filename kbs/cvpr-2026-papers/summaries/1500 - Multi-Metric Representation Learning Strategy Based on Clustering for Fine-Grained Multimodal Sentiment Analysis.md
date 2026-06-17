---
doc_type: short
full_text: sources/1500 - Multi-Metric Representation Learning Strategy Based on Clustering for Fine-Grained Multimodal Sentiment Analysis.md
---

# 1500. Multi-Metric Representation Learning Strategy Based on Clustering for Fine-Grained Multimodal Sentiment Analysis

**Source type:** CVPR 2026 accepted paper
**Paper title:** Multi-Metric Representation Learning Strategy Based on Clustering for Fine-Grained Multimodal Sentiment Analysis
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Multi-Metric_Representation_Learning_Strategy_Based_on_Clustering_for_Fine-Grained_Multimodal_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Multi-Metric_Representation_Learning_Strategy_Based_on_Clustering_for_Fine-Grained_Multimodal_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal sentiment analysis (MSA) aims to identify human emotions through multimodal data. Despite
considerable advances in MSA, we find that emotional class centers often overlap when integrating
data from different modalities into the same representation space. In this paper, we propose a novel
Multi-Metric Representation learning strategy based on clustering (MMRest) to alleviate this issue
through flexible multi-metric representation learning, enabling the model to learn fine-grained
sentiments. Specifically, we first design a module termed Multi-metric Multimodal learning on
Clusters (MMC), which minimizes distances within similar sentiment pairs while maximizing dissimilar
ones, aiming to learn a global metric and local metrics in each cluster from multimodal data.
Afterwards, we develop a Projection and Decision-Level Fusion (PDLF) module, including two parts.
One part utilizes the optimal global and local metrics to obtain a projection value. The other part
combines the projection value with an intermediate score which is obtained through the fusion of
unimodal and multimodal representations to obtain the final sentiment prediction score. Extensive
experiments on the CMU-MOSI and CMU-MOSEI datasets demonstrate that our method is significantly
superior to state-of-the-art methods on various evaluation indicators and parameter count, by
effectively learning fine-grained emotional boundaries. The code will be made open-source if the
paper is accepted.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1500 - Multi-Metric Representation Learning Strategy Based on Clustering for Fine-Grained Multimodal Sentiment Analysis]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Yidan, Wang, Zongheng, Xing, Hongjie, Li, Chunguo, Liu, Xiaoxiao

