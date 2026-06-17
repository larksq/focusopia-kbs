---
doc_type: source
venue: CVPR 2026
paper_index: 79
---

# 0079. RAYNOVA: Scale-Temporal Autoregressive World Modeling in Ray Space

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xie_RAYNOVA_Scale-Temporal_Autoregressive_World_Modeling_in_Ray_Space_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xie_RAYNOVA_Scale-Temporal_Autoregressive_World_Modeling_in_Ray_Space_CVPR_2026_paper.pdf
- Authors: Xie, Yichen, Peng, Chensheng, Abdelfattah, Mazen, Hu, Yihan, Yang, Jiezhi, Higgins, Eric, Brigden, Ryan, Tomizuka, Masayoshi, Zhan, Wei
- Local PDF: not downloaded

## Linked summary

- [[summaries/0079 - RAYNOVA - Scale-Temporal Autoregressive World Modeling in Ray Space]]

## Concepts

- [[concepts/video-generation|Video Generation]]
- [[concepts/world-models|World Models]]

## Abstract

World foundation models aim to simulate the evolution of the real world with physically plausible
behavior. Unlike prior methods that handle spatial and temporal correlations separately, we propose
RAYNOVA, a geometry-agonistic multiview world model for driving scenarios that employs a dual-causal
autoregressive framework. It follows both scale-wise and temporal topological orders in the
autoregressive process, and leverages global attention for unified 4D spatio-temporal reasoning.
Different from existing works that impose strong 3D geometric priors, RAYNOVA constructs an
isotropic spatio-temporal representation across views, frames, and scales based on relative
Plucker-ray positional encoding, enabling robust generalization to diverse camera setups and ego
motions. We further introduce a recurrent training paradigm to alleviate distribution drift in
long-horizon video generation. RAYNOVA achieves state-of-the-art multi-view video generation results
on nuScenes, while offering higher throughput and strong controllability under diverse input
conditions, generalizing to novel views and camera configurations without explicit 3D scene
representation. Our code will be released at https://raynova-ai.github.io/.

