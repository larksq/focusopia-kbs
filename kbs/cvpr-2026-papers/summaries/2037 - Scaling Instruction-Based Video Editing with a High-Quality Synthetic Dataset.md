---
doc_type: short
full_text: sources/2037 - Scaling Instruction-Based Video Editing with a High-Quality Synthetic Dataset.md
---

# 2037. Scaling Instruction-Based Video Editing with a High-Quality Synthetic Dataset

**Source type:** CVPR 2026 accepted paper
**Paper title:** Scaling Instruction-Based Video Editing with a High-Quality Synthetic Dataset
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bai_Scaling_Instruction-Based_Video_Editing_with_a_High-Quality_Synthetic_Dataset_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bai_Scaling_Instruction-Based_Video_Editing_with_a_High-Quality_Synthetic_Dataset_CVPR_2026_paper.pdf

## Abstract-backed summary

Instruction-based video editing promises to democratize content creation, yet its progress is
severely hampered by the scarcity of large-scale, high-quality training data. We introduce Ditto, a
holistic framework designed to tackle this fundamental challenge. At its heart, Ditto features a
novel data generation pipeline that fuses the creative diversity of a leading image editor with an
in-context video generator, overcoming the limited scope of existing models. To make this process
viable, our framework resolves the prohibitive cost-quality trade-off by employing an efficient,
distilled model architecture augmented by a temporal enhancer, which simultaneously reduces
computational overhead and improves temporal coherence. Finally, to achieve full scalability, this
entire pipeline is driven by an intelligent agent that crafts diverse instructions and rigorously
filters the output, ensuring quality control at scale. Using this framework, we invested over 12,000
GPU-days to build Ditto-1M, a new dataset of one million high-fidelity video editing examples. We
trained our model, Editto, on Ditto-1M with a curriculum learning strategy. The results demonstrate
superior instruction-following ability and establish a new state-of-the-art in instruction-based
video editing.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-video-editing|Instruction-Based Video Editing]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-editing|Video Editing]]

## Source note

- [[sources/2037 - Scaling Instruction-Based Video Editing with a High-Quality Synthetic Dataset]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bai, Qingyan, Wang, Qiuyu, Ouyang, Hao, Yu, Yue, Wang, Hanlin, Wang, Wen, Cheng, Ka Leong, Ma, Shuailei, Zeng, Yanhong, Liu, Zichen, Xu, Yinghao, Shen, Yujun, Chen, Qifeng

