---
doc_type: short
full_text: sources/3714 - Opening the Sim-to-Real Door for Humanoid Pixel-to-Action Policy Transfer.md
---

# 3714. Opening the Sim-to-Real Door for Humanoid Pixel-to-Action Policy Transfer

**Source type:** CVPR 2026 accepted paper
**Paper title:** Opening the Sim-to-Real Door for Humanoid Pixel-to-Action Policy Transfer
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xue_Opening_the_Sim-to-Real_Door_for_Humanoid_Pixel-to-Action_Policy_Transfer_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xue_Opening_the_Sim-to-Real_Door_for_Humanoid_Pixel-to-Action_Policy_Transfer_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent progress in GPU-accelerated, photorealistic simulation has opened a scalable data-generation
path for robot learning, where massive physics and visual randomization allow policies to generalize
beyond curated environments. Building on these advances, we develop a teacher-student-bootstrap
learning framework for vision-based humanoid loco-manipulation, using articulated-object interaction
as a representative high-difficulty benchmark. Our approach introduces a staged-reset exploration
strategy that stabilizes long-horizon privileged-policy training, and a GRPO-based fine-tuning
procedure designed to mitigate partial observability and improve closed-loop consistency in
sim-to-real RL. Trained entirely on synthetic simulation data, the resulting policy achieves robust
zero-shot performance across diverse articulated objects--including multiple door types--and
outperforms human teleoperators by up to 31.7% in task completion time under the same whole-body
control stack. This represents the first humanoid sim-to-real policy capable of diverse articulated
loco-manipulation from pure RGB perception.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/3714 - Opening the Sim-to-Real Door for Humanoid Pixel-to-Action Policy Transfer]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xue, Haoru, He, Tairan, Wang, Zi, Ben, Qingwei, Xiao, Wenli, Luo, Zhengyi, Da, Xingye, Castañeda, Fernando, Shi, Guanya, Sastry, Shankar, Fan, Linxi, Zhu, Yuke

