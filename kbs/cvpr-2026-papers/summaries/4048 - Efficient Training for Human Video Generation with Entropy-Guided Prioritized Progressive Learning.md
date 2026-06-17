---
doc_type: short
full_text: sources/4048 - Efficient Training for Human Video Generation with Entropy-Guided Prioritized Progressive Learning.md
---

# 4048. Efficient Training for Human Video Generation with Entropy-Guided Prioritized Progressive Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Efficient Training for Human Video Generation with Entropy-Guided Prioritized Progressive Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Efficient_Training_for_Human_Video_Generation_with_Entropy-Guided_Prioritized_Progressive_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Efficient_Training_for_Human_Video_Generation_with_Entropy-Guided_Prioritized_Progressive_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/4048 - Efficient Training for Human Video Generation with Entropy-Guided Prioritized Progressive Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Changlin, Zhang, Jiawei, Liu, Shuhao, Lin, Sihao, Shi, Zeyi, Li, Zhihui, Chang, Xiaojun

