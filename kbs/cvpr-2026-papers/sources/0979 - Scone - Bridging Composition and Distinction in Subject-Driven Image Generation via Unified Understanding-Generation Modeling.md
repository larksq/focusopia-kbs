---
doc_type: source
venue: CVPR 2026
paper_index: 979
---

# 0979. Scone: Bridging Composition and Distinction in Subject-Driven Image Generation via Unified Understanding-Generation Modeling

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Scone_Bridging_Composition_and_Distinction_in_Subject-Driven_Image_Generation_via_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Scone_Bridging_Composition_and_Distinction_in_Subject-Driven_Image_Generation_via_CVPR_2026_paper.pdf
- Authors: Wang, Yuran, Zeng, Bohan, Tong, Chengzhuo, Liu, Wenxuan, Shi, Yang, Ma, Xiaochen, Liang, Hao, Zhang, Yuanxing, Zhang, Wentao
- Local PDF: not downloaded

## Linked summary

- [[summaries/0979 - Scone - Bridging Composition and Distinction in Subject-Driven Image Generation via Unified Understanding-Generation Modeling]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/subject-driven-image-generation|Subject-Driven Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Abstract

Subject-driven image generation has advanced from single- to multi-subject composition, while
neglecting distinction, the ability to distinguish and generate the correct subject when inputs
contain multiple candidates. This limitation restricts effectiveness in complex, realistic visual
settings. We propose Scone, a unified understanding-generation method that integrates composition
and distinction. Scone enables the understanding expert to act as a semantic bridge, conveying
semantic information and guiding the generation expert to preserve subject identity while minimizing
interference. A two-stage training scheme first learns composition, then enhances distinction
through semantic alignment and attention-based masking. We also introduce SconeEval, a benchmark for
evaluating both composition and distinction across diverse scenarios. Experiments demonstrate that
Scone outperforms existing open-source models in composition and distinction tasks on two
benchmarks. Our model, benchmark, and training data are available at:
https://github.com/Ryann-Ran/Scone.

