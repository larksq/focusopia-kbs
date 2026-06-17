---
doc_type: source
venue: CVPR 2026
paper_index: 680
---

# 0680. Recurrent Video Masked Autoencoders

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zoran_Recurrent_Video_Masked_Autoencoders_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zoran_Recurrent_Video_Masked_Autoencoders_CVPR_2026_paper.pdf
- Authors: Zoran, Daniel, Parthasarathy, Nikhil, Yang, Yi, A Hudson, Drew, Carreira, João, Zisserman, Andrew
- Local PDF: not downloaded

## Linked summary

- [[summaries/0680 - Recurrent Video Masked Autoencoders]]

## Concepts

- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/video-representation-learning|Video Representation Learning]]
- [[concepts/visual-object-tracking|Visual Object Tracking]]

## Abstract

We present Recurrent Video Masked-Autoencoders (RVM): a novel approach to video representation
learning that leverages recurrent computation to model the temporal structure of video data. RVM
couples an asymmetric masking objective with a transformer-based recurrent neural network to
aggregate information over time, training solely on a simple pixel reconstruction loss. This design
yields a highly efficient "generalist" encoder: RVM achieves competitive performance with
state-of-the-art video models (e.g. VideoMAE, V-JEPA) on video-level tasks like action
classification, and point and object tracking, while matching or exceeding the performance of image
models (e.g. DINOv2) on tasks that require strong geometric and dense spatial features. Notably, RVM
achieves strong performance in the small-model regime without requiring knowledge distillation,
exhibiting up to 30xgreater parameter efficiency than competing video masked autoencoders. Finally,
we demonstrate that \model's recurrent nature allows for stable feature propagation over long
temporal horizons with linear computational cost, overcoming some of the limitations of standard
spatio-temporal attention-based video models. Ablation studies further highlight the factors driving
the model's success, with qualitative results showing that RVM learns rich representations of scene
semantics, structure, and motion.

