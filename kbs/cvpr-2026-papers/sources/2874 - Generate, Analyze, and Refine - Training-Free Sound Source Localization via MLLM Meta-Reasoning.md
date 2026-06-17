---
doc_type: source
venue: CVPR 2026
paper_index: 2874
---

# 2874. Generate, Analyze, and Refine: Training-Free Sound Source Localization via MLLM Meta-Reasoning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Park_Generate_Analyze_and_Refine_Training-Free_Sound_Source_Localization_via_MLLM_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Park_Generate_Analyze_and_Refine_Training-Free_Sound_Source_Localization_via_MLLM_CVPR_2026_paper.pdf
- Authors: Park, Subin, Kim, Jung Uk
- Local PDF: not downloaded

## Linked summary

- [[summaries/2874 - Generate, Analyze, and Refine - Training-Free Sound Source Localization via MLLM Meta-Reasoning]]

## Concepts

- [[concepts/audio-visual-learning|Audio-Visual Learning]]
- [[concepts/feature-matching|Feature Matching]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Abstract

Sound source localization task aims to identify the locations of sound-emitting objects by
leveraging correlations between audio and visual modalities. Most existing SSL methods rely on
contrastive learning-based feature matching, but lack explicit reasoning and verification, limiting
their effectiveness in complex acoustic scenes. Inspired by human meta-cognitive processes, we
propose a training-free SSL framework that exploits the intrinsic reasoning capabilities of
Multimodal Large Language Models (MLLMs). Our Generation-Analysis-Refinement (GAR) pipeline consists
of three stages: Generation produces initial bounding boxes and audio classifications; Analysis
quantifies Audio-Visual Consistency via open-set role tagging and anchor voting; and Refinement
applies adaptive gating to prevent unnecessary adjustments. Extensive experiments on single-source
and multi-source benchmarks demonstrate competitive performance. The source code is available at
https://github.com/VisualAIKHU/GAR-SSL.

