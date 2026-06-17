---
doc_type: source
venue: CVPR 2026
paper_index: 3229
---

# 3229. HUMAPS-4D: A Multimodal Dataset for HUman Motion Analysis with Physiological and Semantic informations

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dabrowski_HUMAPS-4D_A_Multimodal_Dataset_for_HUman_Motion_Analysis_with_Physiological_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dabrowski_HUMAPS-4D_A_Multimodal_Dataset_for_HUman_Motion_Analysis_with_Physiological_CVPR_2026_paper.pdf
- Authors: Dabrowski, Matthieu, Ben Jemaa, Ouala, Allaert, Benjamin
- Local PDF: not downloaded

## Linked summary

- [[summaries/3229 - HUMAPS-4D - A Multimodal Dataset for HUman Motion Analysis with Physiological and Semantic informations]]

## Concepts

- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Current advancements in human motion understanding are strongly reliant on video data. Nevertheless,
privacy regulations and operational constraints increasingly restrict the use of visual data in
real-world scenarios. Inferring posture through wearable sensors, such as instrumented insoles
measuring plantar activation, presents itself as a promising alternative. However, the absence of
large-scale multimodal datasets hinders the rigorous benchmarking of these methodologies. We
introduce HUMAPS-4D, a novel multimodal dataset designed for human motion analysis, effectively
bridging computer vision and biomechanics. This dataset integrates synchronized motion capture,
multi-view video, IMUs, plantar pressure signals, sEMG activation patterns, and high-level semantic
annotations. The data was collected from 32 subjects performing 30 actions over a total duration of
14 hours. Participants demonstrate substantial anthropometric variability (age, body proportions,
and morphology), which supports robust generalization across diverse body types. Distinct from
existing resources, this collection offers a unique pairing of low-level physiological signals and
high-level human motor descriptors. This capability enables the development of generative and
inference models conditioned by both physical and semantic constraints, while simultaneously
reducing the reliance on personally identifiable visual data. We establish benchmark tasks
specifically targeting posture reconstruction from plantar pressure, semantic motion segmentation,
physics-informed motricity analysis, and multimodal fusion under privacy-preserving conditions. The
dataset, along with its associated annotation tools and visualization utilities, is scheduled for
online release soon.

