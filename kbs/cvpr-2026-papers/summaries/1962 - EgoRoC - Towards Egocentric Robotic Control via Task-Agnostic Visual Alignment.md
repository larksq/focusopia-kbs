---
doc_type: short
full_text: sources/1962 - EgoRoC - Towards Egocentric Robotic Control via Task-Agnostic Visual Alignment.md
---

# 1962. EgoRoC: Towards Egocentric Robotic Control via Task-Agnostic Visual Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** EgoRoC: Towards Egocentric Robotic Control via Task-Agnostic Visual Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Feng_EgoRoC_Towards_Egocentric_Robotic_Control_via_Task-Agnostic_Visual_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Feng_EgoRoC_Towards_Egocentric_Robotic_Control_via_Task-Agnostic_Visual_Alignment_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent Vision-Language-Action (VLA) models map visual-textual inputs to robotic actions via
end-to-end architectures, yet this approach entangles visual understanding with task-specific
actions. This leads to an exhaustive collection of full operational sequences and parameter
redundancy across tasks, while generic third-person camera setups require fine-tuning for different
hardware due to implicit hand-eye assumptions. We argue that decoupling how robots see from how
robots act is a missing primitive in VLA systems. We present EgoRoC, a plug-and-play egocentric
alignment head that precedes any task policy and exposes only a thin 6-DoF pose interface. EgoRoC
establishes task-agnostic viewpoint consistency from a wrist-mounted (first-person) camera and then
alternates alignment with manipulation, while a diffusion-based online hand-eye module corrects the
action in the end-effector frame for hardware-agnostic deployment. Trained once from static
wrist-target image pairs with relative poses, rather than full manipulation trajectories, EgoRoC
leaves downstream VLAs unchanged. By turning egocentric alignment into a reusable capability, EgoRoC
reduces training redundancy, strengthens zero-shot cross-scene transfer, and scales across VLA
backbones without manual calibration. Across simulation and real settings, attaching EgoRoC
consistently boosts success rates, especially on long-horizon and out-of-distribution tasks, and
improves data efficiency during fine-tuning.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1962 - EgoRoC - Towards Egocentric Robotic Control via Task-Agnostic Visual Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Feng, Wei, Zhang, Chi, Li, Nan, Zhang, Qian, Zhang, Qi, Li, Mingyan

