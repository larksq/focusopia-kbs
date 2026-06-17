---
doc_type: source
venue: CVPR 2026
paper_index: 2628
---

# 2628. From Indoor to Open World: Revealing the Spatial Reasoning Gap in MLLMs

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_From_Indoor_to_Open_World_Revealing_the_Spatial_Reasoning_Gap_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_From_Indoor_to_Open_World_Revealing_the_Spatial_Reasoning_Gap_CVPR_2026_paper.pdf
- Authors: Wu, Mingrui, Wang, Zhaozhi, Wang, Fangjinhua, Yang, Jiaolong, Pollefeys, Marc, Zhang, Tong
- Local PDF: not downloaded

## Linked summary

- [[summaries/2628 - From Indoor to Open World - Revealing the Spatial Reasoning Gap in MLLMs]]

## Concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Abstract

While Multimodal Large Language Models (MLLMs) have achieved impressive performance on semantic
tasks, their spatial intelligence--crucial for robust and grounded AI systems--remains
underdeveloped. Existing benchmarks fall short of diagnosing this limitation: they either focus on
overly simplified qualitative reasoning or rely on domain-specific indoor data, constrained by the
lack of outdoor datasets with verifiable metric ground truth. To bridge this gap, we introduce a
large-scale benchmark built from pedestrian-perspective videos captured with stereo cameras, LiDAR,
and IMU/GPS sensors. This dataset provides metrically precise 3D information, enabling the automatic
generation of spatial reasoning questions that span a hierarchical spectrum--from qualitative
relational reasoning to quantitative metric and kinematic understanding. Evaluations reveal that the
performance gains observed in structured indoor benchmarks vanish in open-world settings. Further
analysis using synthetic abnormal scenes and blinding tests confirms that current MLLMs depend
heavily on linguistic priors instead of grounded visual reasoning. Our benchmark thus provides a
principled platform for diagnosing these limitations and advancing physically grounded spatial
intelligence. Project page: https://mingrui-wu.github.io/osi-bench/

