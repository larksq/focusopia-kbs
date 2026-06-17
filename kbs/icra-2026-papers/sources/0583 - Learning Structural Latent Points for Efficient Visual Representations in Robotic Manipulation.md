---
doc_type: source
venue: ICRA 2026
paper_index: 583
---

# 0583. Learning Structural Latent Points for Efficient Visual Representations in Robotic Manipulation

## Provenance

- arXiv: http://arxiv.org/abs/2605.21258v1
- PDF: https://arxiv.org/pdf/2605.21258v1
- Authors: Yicheng Jiang, Jiaxu Wang, Junhao He, Zesen Gan, Junhao Li, Qiang Zhang, Jingkai Sun, Jiahang Cao, Mingyuan Sun, Xiangyu Yue, Qiming Shao
- Local PDF: not downloaded

## Linked summary

- [[summaries/0583 - Learning Structural Latent Points for Efficient Visual Representations in Robotic Manipulation]]

## Concepts

- [[concepts/address-these|Address These]]
- [[concepts/point-cloud|Point Cloud]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Abstract

Current 3D-aware pretraining methods for embodied perception and manipulation are largely built on
differentiable rendering frameworks, producing either fully implicit neural fields or fully explicit
geometric primitives. Implicit representations, while expressive, lack explicit structural cues,
whereas explicit ones preserve geometry but suffer from resolution limits and weak generalization.
To address these limitations, we propose a novel pretraining framework that learns a hybrid
representation-structural latent points. Specifically, we insert a point-wise latent variational
autoencoder into the latent space of a point-cloud autoencoder, jointly regularizing point-wise
features and coordinates toward a Gaussian prior. The resulting compact latent preserves coarse
structural tendencies, which do not encode precise geometry but capture richer rough shape and
semantic information, effectively combining the expressiveness of implicit representations with the
structural priors of explicit ones. In addition, informed by shared design choices in prior work, we
develop a streamlined, efficient 3DGS-based rendering pipeline that is deliberately kept
lightweight, improving efficiency while leaving greater representational capacity to the front-end
latent module. Extensive evaluations on RLBench, ManiSkill2, and a real-robot platform demonstrate
consistent gains in task success, sample efficiency, and robustness to viewpoint and scene
variations over strong baselines. Ablation studies further confirm that each component of our
framework is critical to overall performance.

