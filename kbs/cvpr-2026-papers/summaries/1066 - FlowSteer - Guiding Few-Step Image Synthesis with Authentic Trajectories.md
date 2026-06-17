---
doc_type: short
full_text: sources/1066 - FlowSteer - Guiding Few-Step Image Synthesis with Authentic Trajectories.md
---

# 1066. FlowSteer: Guiding Few-Step Image Synthesis with Authentic Trajectories

**Source type:** CVPR 2026 accepted paper
**Paper title:** FlowSteer: Guiding Few-Step Image Synthesis with Authentic Trajectories
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ke_FlowSteer_Guiding_Few-Step_Image_Synthesis_with_Authentic_Trajectories_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ke_FlowSteer_Guiding_Few-Step_Image_Synthesis_with_Authentic_Trajectories_CVPR_2026_paper.pdf

## Abstract-backed summary

With the success of flow matching in visual generation, sampling efficiency remains a critical
bottleneck for its practical application. Among flow models' accelerating methods, ReFlow has been
somehow overlooked although it has theoretical consistency with flow matching. This is primarily due
to its suboptimal performance in practical scenarios compared to consistency distillation and score
distillation. In this work, we investigate this issue within the ReFlow framework and propose
FlowSteer, a method unlocks the potential of ReFlow-based distillation by guiding the student along
teacher's authentic generation trajectories. We first identify that Piecewised ReFlow's performance
is hampered by a critical distribution mismatch during the training and propose Online Trajectory
Alignment(OTA) to resolve it. Then, we introduce a adversarial distillation objective applied
directly on the ODE trajectory, improving the student's adherence to the teacher's generation
trajectory. Furthermore, we find and fix a previously undiscovered flaw in the widely-used \texttt
FlowMatchEulerDiscreteScheduler that largely degrades few-step inference quality. Our experiment
result on SD3 demonstrates our method's efficacy.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1066 - FlowSteer - Guiding Few-Step Image Synthesis with Authentic Trajectories]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ke, Lei, Yin, Hubery, Liu, Gongye, Lv, Zhengyao, Guo, Jingcai, Li, Chen, Luo, Wenhan, Yang, Yujiu, Lyu, Jing

