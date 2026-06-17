---
doc_type: short
full_text: sources/0957 - PlannerRFT - Reinforcing Diffusion Planners through Closed-Loop and Sample-Efficient Fine-Tuning.md
---

# 0957. PlannerRFT: Reinforcing Diffusion Planners through Closed-Loop and Sample-Efficient Fine-Tuning

**Source type:** CVPR 2026 accepted paper
**Paper title:** PlannerRFT: Reinforcing Diffusion Planners through Closed-Loop and Sample-Efficient Fine-Tuning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_PlannerRFT_Reinforcing_Diffusion_Planners_through_Closed-Loop_and_Sample-Efficient_Fine-Tuning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_PlannerRFT_Reinforcing_Diffusion_Planners_through_Closed-Loop_and_Sample-Efficient_Fine-Tuning_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion-based planners have emerged as a promising approach for human-like trajectory generation
in autonomous driving. Recent works incorporate reinforcement fine-tuning to enhance the robustness
of diffusion planners through reward-oriented optimization in a generation-evaluation loop. However,
they struggle to generate multi-modal, scenario-adaptive trajectories, hindering the exploitation
efficiency of informative rewards during fine-tuning. To resolve this, we propose PlannerRFT, a
sample-efficient reinforcement fine-tuning framework for diffusion-based planners. PlannerRFT adopts
a dual-branch optimization that simultaneously refines the trajectory distribution and adaptively
guides the denoising process toward more promising exploration, without altering the original
inference pipeline. To support parallel learning at scale, we develop nuMax, an optimized simulator
that achieves 10 times faster rollout compared to native nuPlan. Extensive experiments shows that
PlannerRFT yields state-of-the-art performance with distinct behaviors emerging during the learning
process.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0957 - PlannerRFT - Reinforcing Diffusion Planners through Closed-Loop and Sample-Efficient Fine-Tuning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Hongchen, Li, Tianyu, Yang, Jiazhi, Shang, Mingyang, Wu, Gaoqiang, Wang, Caojun, Tian, Haochen, Lin, Zengrong, Hao, Zhihui, Lang, XianPeng, Hu, Jia, Li, Hongyang

