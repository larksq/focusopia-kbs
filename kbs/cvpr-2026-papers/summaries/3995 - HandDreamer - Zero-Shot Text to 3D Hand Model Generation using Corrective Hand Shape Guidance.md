---
doc_type: short
full_text: sources/3995 - HandDreamer - Zero-Shot Text to 3D Hand Model Generation using Corrective Hand Shape Guidance.md
---

# 3995. HandDreamer: Zero-Shot Text to 3D Hand Model Generation using Corrective Hand Shape Guidance

**Source type:** CVPR 2026 accepted paper
**Paper title:** HandDreamer: Zero-Shot Text to 3D Hand Model Generation using Corrective Hand Shape Guidance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Rosh_HandDreamer_Zero-Shot_Text_to_3D_Hand_Model_Generation_using_Corrective_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Rosh_HandDreamer_Zero-Shot_Text_to_3D_Hand_Model_Generation_using_Corrective_CVPR_2026_paper.pdf

## Abstract-backed summary

The emergence of virtual reality has necessitated the generation of detailed and customizable 3D
hand models for interaction in the virtual world. However, the current methods for 3D hand model
generation are both expensive and cumbersome, offering very little customizability to the users.
While recent advancements in zero-shot text-to-3D synthesis have enabled the generation of diverse
and customizable 3D models using Score Distillation Sampling (SDS), they do not generalize very well
to 3D hand model generation, resulting in unnatural hand structures, view-inconsistencies and loss
of details. To address these limitations, we introduce HandDreamer, the first method for zero-shot
3D hand model generation from text prompts. Our findings suggest that view-inconsistencies in SDS is
primarily caused due to the ambiguity in the probability landscape described by the text prompt,
resulting in similar views converging to different modes of the distribution. This is particularly
aggravated for hands due to the large variations in articulations and poses. To alleviate this, we
propose to use MANO hand model based initialization and a hand skeleton guided diffusion process to
provide a strong prior for the hand structure and to ensure view and pose consistency. Further, we
propose a novel corrective hand shape guidance loss to ensure that all the views of the 3D hand
model converges to view-consistent modes, without leading to geometric distortions. Extensive
evaluations demonstrate the superiority of our method over the state-of-the-art methods, paving a
new way forward in 3D hand model generation.

## Key concepts

- [[concepts/3d-asset-generation|3D Asset Generation]]
- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/3d-scene-generation|3D Scene Generation]]

## Source note

- [[sources/3995 - HandDreamer - Zero-Shot Text to 3D Hand Model Generation using Corrective Hand Shape Guidance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Rosh, Green, Kukreja, Prateek, Vishakha,, H, Pawan Prasad B

