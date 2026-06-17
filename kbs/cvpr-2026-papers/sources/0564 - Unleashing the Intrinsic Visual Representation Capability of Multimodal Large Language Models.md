---
doc_type: source
venue: CVPR 2026
paper_index: 564
---

# 0564. Unleashing the Intrinsic Visual Representation Capability of Multimodal Large Language Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Unleashing_the_Intrinsic_Visual_Representation_Capability_of_Multimodal_Large_Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Unleashing_the_Intrinsic_Visual_Representation_Capability_of_Multimodal_Large_Language_CVPR_2026_paper.pdf
- Authors: Li, Hengzhuang, Zhang, Xinsong, Peng, Qiming, Luo, Bin, Hu, Han, Jiang, Dengyang, Ye, Han-Jia, Zhang, Teng, Jin, Hai
- Local PDF: not downloaded

## Linked summary

- [[summaries/0564 - Unleashing the Intrinsic Visual Representation Capability of Multimodal Large Language Models]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Multimodal Large Language Models (MLLMs) have demonstrated remarkable proficiency in multimodal
tasks.Despite their impressive performance, MLLMs suffer from the modality imbalance issue, where
visual information is often underutilized compared to textual representations in deeper layers,
leading to degraded visual performance or hallucinations.This issue stems from the predominant
reliance on next-text-token-prediction during training, which fails to provide direct visual
supervisory signals, resulting in progressive homogenization of visual representations throughout
the layers.To this end, we propose Latent Visual Reconstruction (LaVer), a novel training framework
that facilitates MLLMs in learning more discriminative visual representations via masked image
modeling in the joint latent semantic space of LLM.Our method offers direct visual activation to
MLLMs, which exhibit increased visual attention allocation, indicating enhanced utilization of
visual information.Extensive experiments across diverse benchmarks prove the superiority of our
approach in various scenarios, especially those requiring dense visual capabilities.Code will be
publicly available upon publication.

