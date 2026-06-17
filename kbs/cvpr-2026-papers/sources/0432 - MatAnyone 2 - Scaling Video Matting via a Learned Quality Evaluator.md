---
doc_type: source
venue: CVPR 2026
paper_index: 432
---

# 0432. MatAnyone 2: Scaling Video Matting via a Learned Quality Evaluator

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_MatAnyone_2_Scaling_Video_Matting_via_a_Learned_Quality_Evaluator_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_MatAnyone_2_Scaling_Video_Matting_via_a_Learned_Quality_Evaluator_CVPR_2026_paper.pdf
- Authors: Yang, Peiqing, Zhou, Shangchen, Hao, Kai, Tao, Qingyi
- Local PDF: not downloaded

## Linked summary

- [[summaries/0432 - MatAnyone 2 - Scaling Video Matting via a Learned Quality Evaluator]]

## Concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

Video matting remains limited by the scale and realism of existing datasets. While leveraging
segmentation data can enhance semantic stability, the lack of effective boundary supervision often
leads to segmentation-like mattes lacking fine details. To this end, we introduce a learned Quality
Evaluator (QE) that assesses semantic and boundary quality of alpha mattes without ground truth. It
produces a pixel-wise evaluation map that identifies reliable and erroneous regions, enabling
fine-grained quality assessment. The QE scales up video matting in two ways: (1) as an online
matting-quality feedback during training to suppress erroneous regions, providing comprehensive
supervision, and (2) as an offline selection module for data curation, improving annotation quality
by combining the strengths of leading video and image matting models. This process allows us to
build a large-scale real-world video matting dataset, VMReal, containing 28K clips and 2.4M frames.
To handle large appearance variations in long videos, we introduce a reference-frame training
strategy that incorporates long-range frames beyond the local window for effective training. Our
MatAnyone 2 achieves state-of-the-art performance on both synthetic and real-world benchmarks,
surpassing prior methods across all metrics.

