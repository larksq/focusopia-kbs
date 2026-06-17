---
doc_type: source
venue: CVPR 2026
paper_index: 594
---

# 0594. VGGDrive: Empowering Vision-Language Models with Cross-View Geometric Grounding for Autonomous Driving

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_VGGDrive_Empowering_Vision-Language_Models_with_Cross-View_Geometric_Grounding_for_Autonomous_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_VGGDrive_Empowering_Vision-Language_Models_with_Cross-View_Geometric_Grounding_for_Autonomous_CVPR_2026_paper.pdf
- Authors: Wang, Jie, Li, Guang, Huang, Zhijian, Dang, Chenxu, Ye, Hangjun, Han, Yahong, Chen, Long
- Local PDF: not downloaded

## Linked summary

- [[summaries/0594 - VGGDrive - Empowering Vision-Language Models with Cross-View Geometric Grounding for Autonomous Driving]]

## Concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

The significance of cross-view 3D geometric modeling capabilities for autonomous driving is
self-evident, yet existing Vision-Language Models (VLMs) inherently lack this capability, resulting
in their mediocre performance. While some promising approaches attempt to mitigate this by
constructing Q&A data for auxiliary training, they still fail to fundamentally equip VLMs with the
ability to comprehensively handle diverse evaluation protocols. We thus chart a new course,
advocating for the infusion of VLMs with the cross-view geometric grounding of mature 3D foundation
models, closing this critical capability gap in autonomous driving. In this spirit, we propose a
novel architecture, VGGDrive, which empowers Vision-language models with cross-view Geometric
Grounding for autonomous Driving. Concretely, to bridge the cross-view 3D geometric features from
the frozen visual 3D model with the VLM's 2D visual features, we introduce a plug-and-play
Cross-View 3D Geometric Enabler (CVGE). The CVGE decouples the base VLM architecture and effectively
empowers the VLM with 3D features through a hierarchical adaptive injection mechanism. Extensive
experiments show that VGGDrive enhances base VLM performance across five autonomous driving
benchmarks, including tasks like cross-view risk perception, motion prediction, and trajectory
planning. It's our belief that mature 3D foundation models can empower autonomous driving tasks
through effective integration, and we hope our initial exploration demonstrates the potential of
this paradigm to the autonomous driving community.

