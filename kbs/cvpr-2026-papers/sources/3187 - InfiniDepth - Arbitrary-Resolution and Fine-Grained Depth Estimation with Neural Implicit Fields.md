---
doc_type: source
venue: CVPR 2026
paper_index: 3187
---

# 3187. InfiniDepth: Arbitrary-Resolution and Fine-Grained Depth Estimation with Neural Implicit Fields

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_InfiniDepth_Arbitrary-Resolution_and_Fine-Grained_Depth_Estimation_with_Neural_Implicit_Fields_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_InfiniDepth_Arbitrary-Resolution_and_Fine-Grained_Depth_Estimation_with_Neural_Implicit_Fields_CVPR_2026_paper.pdf
- Authors: Yu, Hao, Lin, Haotong, Wang, Jiawei, Li, Jiaxin, Wang, Yida, Zhang, Xueyang, Wang, Yue, Zhou, Xiaowei, Hu, Ruizhen, Peng, Sida
- Local PDF: not downloaded

## Linked summary

- [[summaries/3187 - InfiniDepth - Arbitrary-Resolution and Fine-Grained Depth Estimation with Neural Implicit Fields]]

## Concepts

- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/metric-depth-estimation|Metric Depth Estimation]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Abstract

Existing depth estimation methods are fundamentally limited to predicting depth on discrete image
grids. Such representations restrict their scalability to arbitrary output resolutions and hinder
the geometric detail recovery. This paper introduces InfiniDepth, which represents depth as neural
implicit fields. Through a simple yet effective local implicit decoder, we can query depth at
continuous 2D coordinates, enabling arbitrary-resolution and fine-grained depth estimation. To
better assess our method's capabilities, we curate a high-quality 4K synthetic benchmark from five
different games, spanning diverse scenes with rich geometric and appearance details. Extensive
experiments demonstrate that InfiniDepth achieves state-of-the-art performance on both synthetic and
real-world benchmarks across relative and metric depth estimation tasks, particularly excelling in
fine-detail regions. It also benefits the task of novel view synthesis under large viewpoint shifts,
producing high-quality results with fewer holes and artifacts. Code and data will be made publicly
available.

