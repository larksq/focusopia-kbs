---
doc_type: source
venue: CVPR 2026
paper_index: 635
---

# 0635. DiG: Differential Grounding for Enhancing Fine-Grained Perception in Multimodal Large Language Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tao_DiG_Differential_Grounding_for_Enhancing_Fine-Grained_Perception_in_Multimodal_Large_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tao_DiG_Differential_Grounding_for_Enhancing_Fine-Grained_Perception_in_Multimodal_Large_CVPR_2026_paper.pdf
- Authors: Tao, Zhou, Wang, Shida, Hua, YongXiang, Cao, Haoyu, Xu, Linli
- Local PDF: not downloaded

## Linked summary

- [[summaries/0635 - DiG - Differential Grounding for Enhancing Fine-Grained Perception in Multimodal Large Language Models]]

## Concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Multimodal Large Language Models have achieved impressive performance on a variety of
vision-language tasks, yet their fine-grained visual perception and precise spatial reasoning remain
limited. In this work, we introduce DiG (Differential Grounding), a novel proxy task framework where
MLLMs learn fine-grained perception by identifying and localizing all differences between similar
image pairs without prior knowledge of their number. To support scalable training, we develop an
automated 3D rendering-based data generation pipeline that produces high-quality paired images with
fully controllable discrepancies. To address the sparsity of difference signals, we further employ
curriculum learning that progressively increases complexity from single to multiple differences,
enabling stable optimization. Extensive experiments demonstrate that DiG significantly improves
model performance across a variety of visual perception benchmarks and that the learned fine-grained
perception skills transfer effectively to standard downstream tasks, including RefCOCO, RefCOCO+,
RefCOCOg, and general multimodal perception benchmarks. Our results highlight differential grounding
as a scalable and robust approach for advancing fine-grained visual reasoning in MLLMs.

