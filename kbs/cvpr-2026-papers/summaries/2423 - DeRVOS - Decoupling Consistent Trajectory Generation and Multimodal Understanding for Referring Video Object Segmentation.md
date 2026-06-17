---
doc_type: short
full_text: sources/2423 - DeRVOS - Decoupling Consistent Trajectory Generation and Multimodal Understanding for Referring Video Object Segmentation.md
---

# 2423. DeRVOS: Decoupling Consistent Trajectory Generation and Multimodal Understanding for Referring Video Object Segmentation

**Source type:** CVPR 2026 accepted paper
**Paper title:** DeRVOS: Decoupling Consistent Trajectory Generation and Multimodal Understanding for Referring Video Object Segmentation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cheng_DeRVOS_Decoupling_Consistent_Trajectory_Generation_and_Multimodal_Understanding_for_Referring_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cheng_DeRVOS_Decoupling_Consistent_Trajectory_Generation_and_Multimodal_Understanding_for_Referring_CVPR_2026_paper.pdf

## Abstract-backed summary

Referring video object segmentation (RVOS) aims to segment objects within a video according to
natural language expressions. Unlike earlier works focusing on static single-object scenarios,
recent studies address more complex motion scenes. Previous methods typically adopt a query-based,
logically multi-stage pipeline to handle these scenarios. However, this paradigm learns trajectory
consistency modeling and multimodal fusion from scratch, which often leads to trajectory
inconsistencies and insufficient multimodal understanding. To address these limitations, we propose
DeRVOS, a framework that decouples RVOS into two key branches: consistent trajectory generation and
multimodal understanding. We extract temporally consistent object representations using a powerful
pretrained instance trajectory generation model and perform cross-modal alignment via a unified
multimodal encoder, enabling upstream modeling of trajectory consistency and vision-language
understanding. This design reduces RVOS to the task of modeling the relationship between referring
expressions and instance trajectories. To connect the two branches and enable efficient motion-aware
semantic understanding, we introduce the Trajectory Alignment and Implicit Selection (TAIS) module,
which progressively performs cross-frame multimodal alignment and motion-guided implicit trajectory
selection. Extensive experiments demonstrate that DeRVOS achieves state-of-the-art results on both
traditional RVOS benchmarks and the challenging MeViS dataset, surpassing LVLM-based methods by
4.7%.

## Key concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/referring-segmentation|Referring Segmentation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Source note

- [[sources/2423 - DeRVOS - Decoupling Consistent Trajectory Generation and Multimodal Understanding for Referring Video Object Segmentation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cheng, Wenxuan, Dai, Ming, Lu, Huimin, Yang, Wankou

