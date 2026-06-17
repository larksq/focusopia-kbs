---
doc_type: source
venue: CVPR 2026
paper_index: 791
---

# 0791. Efficient Video Object Segmentation and Tracking with Recurrent Dynamic Submodel

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tang_Efficient_Video_Object_Segmentation_and_Tracking_with_Recurrent_Dynamic_Submodel_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tang_Efficient_Video_Object_Segmentation_and_Tracking_with_Recurrent_Dynamic_Submodel_CVPR_2026_paper.pdf
- Authors: Tang, Weidong, Liang, Zhiyuan, Wan, Xinyan, Zhu, Chen, Xu, Zhaopan, Zhou, Pengfei, Song, Yan, You, Yang, Zhao, Wangbo
- Local PDF: not downloaded

## Linked summary

- [[summaries/0791 - Efficient Video Object Segmentation and Tracking with Recurrent Dynamic Submodel]]

## Concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/single-object-tracking|Single Object Tracking]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Abstract

Large vision foundation models, such as SAM2, have achieved remarkable performance in video object
segmentation and tracking (VOST). However, their effectiveness is hindered by significant
computational overhead. While model pruning is a widely used strategy to address this issue,
traditional static and input-agnostic pruning approaches fall short in managing the diverse and
complex nature of video data effectively. A promising alternative is dynamic networks, yet they
often struggle to translate theoretical computational reductions into actual acceleration.
Furthermore, both static and dynamic approaches typically focus on visual features of individual
frames while neglecting the temporal correlations between them, limiting their performance in
handling complex video streams.To address these challenges, we propose Recurrent Dynamic Submodel
(RDS), a dynamic architecture that adaptively selects submodel blocks for each frame. Specifically,
it has a lightweight Prediction-aware Router (PAR), which leverages both the segmentation mask from
the previous frame and the visual features of the current frame to make routing decisions, enabling
the submodel to explicitly capture the temporal nature of video data. Additionally, to reduce the
cost of adapting the dynamic submodel, we introduce an Importance-aware LoRA (I-LoRA), tuning
parameters only in the most critical blocks. Extensive experiments show that our approach achieves
an optimal trade-off between performance and speed, requiring minimal trainable parameters and
training data.

