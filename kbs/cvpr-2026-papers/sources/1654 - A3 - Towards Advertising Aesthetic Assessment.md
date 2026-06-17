---
doc_type: source
venue: CVPR 2026
paper_index: 1654
---

# 1654. A3: Towards Advertising Aesthetic Assessment

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ji_A3_Towards_Advertising_Aesthetic_Assessment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ji_A3_Towards_Advertising_Aesthetic_Assessment_CVPR_2026_paper.pdf
- Authors: Ji, Kaiyuan, Gao, Yixuan, Sun, Lu, Zheng, Yushuo, Chen, Zijian, Zhang, Jianbo, Zhu, Xiangyang, Tian, Yuan, Zhang, Zicheng, Zhai, Guangtao
- Local PDF: not downloaded

## Linked summary

- [[summaries/1654 - A3 - Towards Advertising Aesthetic Assessment]]

## Concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Advertising images significantly impact commercial conversion rates and brand equity, yet current
evaluation methods rely on subjective judgments, lacking scalability, standardized criteria, and
interpretability. To address these challenges, we present **A3 (Advertising Aesthetic Assessment)**,
a comprehensive framework encompassing four components: a paradigm (**A3-Law**), a dataset
(**A3-Dataset**), a multimodal large language model (**A3-Align**), and a benchmark (**A3-Bench**).
Central to A3 is a theory-driven paradigm, A3-Law, comprising three hierarchical stages: (1)
Perceptual Attention, evaluating perceptual image signals for their ability to attract attention;
(2) Formal Interest, assessing formal composition of image color and spatial layout in evoking
interest; and (3) Desire Impact, measuring desire evocation from images and their persuasive impact.
Building on A3-Law, we construct A3-Dataset with 120K instruction-response pairs from 30K
advertising images, each richly annotated with multi-dimensional labels and Chain-of-Thought (CoT)
rationales. We further develop A3-Align, trained under A3-Law with CoT-guided learning on
A3-Dataset. Extensive experiments on A3-Bench demonstrate that A3-Align achieves superior alignment
with A3-Law compared to existing models, and this alignment generalizes well to quality
advertisement selection and prescriptive advertisement critique, indicating its potential for
broader deployment. Dataset, code, and models can be found at: https://github.com/euleryuan/A3-Align

