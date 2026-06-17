---
doc_type: short
full_text: sources/3482 - COPE - Consistent Occlusion and Prompt Enhancement Network for Occluded Person Re-identification.md
---

# 3482. COPE: Consistent Occlusion and Prompt Enhancement Network for Occluded Person Re-identification

**Source type:** CVPR 2026 accepted paper
**Paper title:** COPE: Consistent Occlusion and Prompt Enhancement Network for Occluded Person Re-identification
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_COPE_Consistent_Occlusion_and_Prompt_Enhancement_Network_for_Occluded_Person_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_COPE_Consistent_Occlusion_and_Prompt_Enhancement_Network_for_Occluded_Person_CVPR_2026_paper.pdf

## Abstract-backed summary

Occlusion presents two critical challenges for person re-identification (Re-ID): feature
interference and information loss. While existing efforts have explored occlusion-aware data
augmentation and feature reconstruction to mitigate these issues, the former often fails to address
erroneous matches caused by similar occlusion patterns and background distractions, whereas the
latter typically introduces significant computational overhead. To overcome these limitations, we
propose a Consistent Occlusion and Prompt Enhancement (COPE) network. COPE incorporates a
Cross-Identity Consistent Occlusion (CICO) module that applies identical occlusions across different
identities and encourages feature similarity in the same occluded regions across different
identities to reduce occlusion feature interference. A Prompt Background Filling (PBF) module
leverages vision-language alignment to generate foreground heatmaps and performs random background
filling, enhancing feature robustness under varying backgrounds. Additionally, a lightweight Prompt
Similarity Scoring (PSS) module refines retrieval similarity by utilizing prompt-guided reliability
scores. Extensive experiments on both occluded and holistic Re-ID benchmarks demonstrate that COPE
consistently outperforms existing methods. Notably, it achieves 82.4% Rank-1 accuracy and 76.4% mAP
on the challenging Occluded-Duke dataset. The code is available at https://github.com/Cecoming/COPE.

## Key concepts

- [[concepts/3d-human-pose-estimation|3D Human Pose Estimation]]
- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/person-re-identification|Person Re-Identification]]

## Source note

- [[sources/3482 - COPE - Consistent Occlusion and Prompt Enhancement Network for Occluded Person Re-identification]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Sun, Siyi, Lin, Jinliang, Weng, Juanjuan, Liu, Zhihui, Li, Shaozi, Luo, Zhiming

