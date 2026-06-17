---
doc_type: source
venue: CVPR 2026
paper_index: 2270
---

# 2270. HySeg: Learning Generative Priors for Structure-Aware Remote Sensing Segmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Qiu_HySeg_Learning_Generative_Priors_for_Structure-Aware_Remote_Sensing_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Qiu_HySeg_Learning_Generative_Priors_for_Structure-Aware_Remote_Sensing_Segmentation_CVPR_2026_paper.pdf
- Authors: Qiu, Jie, Li, Xin, Yang, Fan, Wang, Yan, Yu, Dong, Wang, Changying, Dai, Linwei, Chen, Yongxiang, Chen, Youqin, Chen, Jianzhang
- Local PDF: not downloaded

## Linked summary

- [[summaries/2270 - HySeg - Learning Generative Priors for Structure-Aware Remote Sensing Segmentation]]

## Concepts

- [[concepts/earth-observation|Earth Observation]]
- [[concepts/multimodal-remote-sensing|Multimodal Remote Sensing]]
- [[concepts/remote-sensing|Remote Sensing]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]

## Abstract

High-resolution remote sensing imagery exhibits complex spatial regularities where topology,
continuity, and region adjacency govern semantic organization. However, existing remote sensing
image semantic segmentation (RSISS) networks, being predominantly discriminative, estimate strong
posteriors from data while lacking generative priors that encode such structural dependencies. This
imbalance leads to fragmented boundaries, texture overfitting, and poor cross-dataset
generalization. We address this challenge by reformulating RSISS as posterior inference grounded in
generative structural priors, introducing HySeg , a hybrid generative-discriminative segmentation
paradigm that learns structure-consistent priors through generative modeling and guides posterior
inference for remote sensing segmentation. At its core, the MeanStruct module, a MeanFlow-based
generative prior learner, models semantic topology as a continuous stochastic field, while the
Prior-to-Affinity Projection (P2A) dynamically transforms this field into topology-aware,
class-conditional affinities that guide posterior inference in the Dynamic Affinity-driven
Segmentation (DAS) head. Our approach is model-agnostic and seamlessly integrates with diverse
backbones, consistently improving structural coherence and generalization. Across four challenging
RSISS benchmarks, HySeg achieves state-of-the-art performance and advances remote sensing
segmentation from appearance-based perception to structural reasoning. Our code is available at
https://github.com/HeryJie/HySeg.

