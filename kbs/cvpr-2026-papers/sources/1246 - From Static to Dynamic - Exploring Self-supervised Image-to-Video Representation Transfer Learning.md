---
doc_type: source
venue: CVPR 2026
paper_index: 1246
---

# 1246. From Static to Dynamic: Exploring Self-supervised Image-to-Video Representation Transfer Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_From_Static_to_Dynamic_Exploring_Self-supervised_Image-to-Video_Representation_Transfer_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_From_Static_to_Dynamic_Exploring_Self-supervised_Image-to-Video_Representation_Transfer_Learning_CVPR_2026_paper.pdf
- Authors: Liu, Yang, Xu, Qianqian, Wen, Peisong, Dai, Siran, Zhao, Xilin, Huang, Qingming
- Local PDF: not downloaded

## Linked summary

- [[summaries/1246 - From Static to Dynamic - Exploring Self-supervised Image-to-Video Representation Transfer Learning]]

## Concepts

- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/video-representation-learning|Video Representation Learning]]

## Abstract

Recent studies have made notable progress in video representation learning by transferring
image-pretrained models to video tasks, typically with complex temporal modules and video
fine-tuning. However, fine-tuning heavy modules may compromise inter-video semantic separability,
i.e., the essential ability to distinguish objects across videos. While reducing the tunable
parameters hinders their intra-video temporal consistency, which is required for stable
representations of the same object within a video. This dilemma indicates a potential trade-off
between the intra-video temporal consistency and inter-video semantic separability during
image-to-video transfer. To this end, we propose the Consistency-Separability Trade-off Transfer
Learning (Co-Settle) framework, which applies a lightweight projection layer on top of the frozen
image-pretrained encoder to adjust representation space with a temporal cycle consistency objective
and a semantic separability constraint. We further provide a theoretical support showing that the
optimized projection yields a better trade-off between the two properties under appropriate
conditions. Experiments on eight image-pretrained models demonstrate consistent improvements across
multiple levels of video tasks with only five epochs of self-supervised training. The code is
available at https://github.com/yafeng19/Co-Settle.

