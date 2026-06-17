---
doc_type: source
venue: CVPR 2026
paper_index: 4048
---

# 4048. Efficient Training for Human Video Generation with Entropy-Guided Prioritized Progressive Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Efficient_Training_for_Human_Video_Generation_with_Entropy-Guided_Prioritized_Progressive_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Efficient_Training_for_Human_Video_Generation_with_Entropy-Guided_Prioritized_Progressive_CVPR_2026_paper.pdf
- Authors: Li, Changlin, Zhang, Jiawei, Liu, Shuhao, Lin, Sihao, Shi, Zeyi, Li, Zhihui, Chang, Xiaojun
- Local PDF: not downloaded

## Linked summary

- [[summaries/4048 - Efficient Training for Human Video Generation with Entropy-Guided Prioritized Progressive Learning]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Human video generation has advanced rapidly with the development of diffusion models, but the high
computational cost and substantial memory consumption associated with training these models on
high-resolution, multi-frame data pose significant challenges. In this paper, we propose
Entropy-Guided Prioritized Progressive Learning (Ent-Prog), an efficient training framework tailored
for diffusion models on human video generation. First, we introduce Conditional Entropy Inflation
(CEI) to assess the importance of different model components on the target conditional generation
task, enabling prioritized training of the most critical components. Second, we introduce an
adaptive progressive schedule that adaptively increases computational complexity during training by
measuring the convergence efficiency. Ent-Prog reduces both training time and GPU memory consumption
while maintaining model performance. Extensive experiments across three datasets, demonstrate the
effectiveness of Ent-Prog, achieving up to 2.2x training speedup and 2.4x GPU memory reduction
without compromising generative performance.

