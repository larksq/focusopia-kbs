---
doc_type: source
venue: CVPR 2026
paper_index: 147
---

# 0147. OpenDance: Multimodal Controllable 3D Dance Generation with Large-scale Internet Data

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_OpenDance_Multimodal_Controllable_3D_Dance_Generation_with_Large-scale_Internet_Data_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_OpenDance_Multimodal_Controllable_3D_Dance_Generation_with_Large-scale_Internet_Data_CVPR_2026_paper.pdf
- Authors: Zhang, Jinlu, Kang, Zixi, Liu, Libin, Chang, Jianlong, Tian, Qi, Gao, Feng, Wang, Yizhou
- Local PDF: not downloaded

## Linked summary

- [[summaries/0147 - OpenDance - Multimodal Controllable 3D Dance Generation with Large-scale Internet Data]]

## Concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Music-driven 3D dance generation offers significant creative potential, yet practical applications
demand versatile and multimodal control. Given the highly dynamic and complex human motion covering
various styles and genres, dance generation requires satisfying diverse conditions beyond just music
(e.g., spatial trajectories, keyframe gestures, or style descriptions). However, the absence of a
large-scale and richly annotated dataset severely hinders progress. In this paper, we build
OpenDanceSet, an extensive human dance dataset comprising over 100 hours across 14 genres and 147
subjects. Each sample has rich annotations to facilitate robust cross-modal learning: 3D motion,
paired music, 2D keypoints, trajectories, and expert-annotated text descriptions. Furthermore, we
propose OpenDanceNet, a unified masked modeling framework for controllable dance generation,
including a disentangled auto-encoder and a multimodal joint-prediction Transformer. OpenDanceNet
supports generation conditioned on music and arbitrary combinations of text, keypoints, or
trajectories. Comprehensive experiments demonstrate that our work achieves high-fidelity synthesis
with strong diversity and realistic physical contacts, while also offering flexible control over
spatial and stylistic conditions.

