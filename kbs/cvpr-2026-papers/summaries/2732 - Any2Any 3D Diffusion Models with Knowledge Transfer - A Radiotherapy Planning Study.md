---
doc_type: short
full_text: sources/2732 - Any2Any 3D Diffusion Models with Knowledge Transfer - A Radiotherapy Planning Study.md
---

# 2732. Any2Any 3D Diffusion Models with Knowledge Transfer: A Radiotherapy Planning Study

**Source type:** CVPR 2026 accepted paper
**Paper title:** Any2Any 3D Diffusion Models with Knowledge Transfer: A Radiotherapy Planning Study
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Any2Any_3D_Diffusion_Models_with_Knowledge_Transfer_A_Radiotherapy_Planning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Any2Any_3D_Diffusion_Models_with_Knowledge_Transfer_A_Radiotherapy_Planning_CVPR_2026_paper.pdf

## Abstract-backed summary

Voxel-wise dose prediction is a critical yet challenging task in radiotherapy (RT) planning, as
bespoke models trained from scratch often struggle to generalize across institutions, scanners, and
planning protocols. Meanwhile, large generative backbones pretrained on billion-scale visual data
have learned strong geometric and structural priors that may transfer beyond their source domain. We
propose DiffKT3D, an Any2Any 3D diffusion framework that transfers prior knowledge from pretrained
video diffusion models to clinically meaningful dose prediction. To support flexible conditioning
over heterogeneous clinical inputs, including CT, target and organ masks, body mask, and beam
descriptors, we introduce a modality- and role-aware Any2Any formulation that avoids cross-attention
while retaining a unified conditioning interface. We further apply reinforcement-learning (RL)
post-training with a clinically informed Scorecard reward to align generations with institutional
treatment preferences. On the GDP--HMM challenge, DiffKT3D reduces voxel-wise MAE from 2.07 to 1.93
relative to the top challenge solution, while also improving image quality and clinical preference
alignment. These results show that pretrained diffusion priors, combined with flexible multimodal
conditioning and scorecard-aligned post-training, provide an effective approach to RT dose
prediction.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/2732 - Any2Any 3D Diffusion Models with Knowledge Transfer - A Radiotherapy Planning Study]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Yuhan, Li, Zihan, Liu, Han, Arberet, Simon, Kraus, Martin, Zhou, Yuyin, Ghesu, Florin-Cristian, Comaniciu, Dorin, Kamen, Ali, Gao, Riqiang

