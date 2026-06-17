---
doc_type: short
full_text: sources/1334 - Diffusion Forcing Planner - History-Annealed Planning with Time-Dependent Guidance for Autonomous Driving.md
---

# 1334. Diffusion Forcing Planner: History-Annealed Planning with Time-Dependent Guidance for Autonomous Driving

**Source type:** CVPR 2026 accepted paper
**Paper title:** Diffusion Forcing Planner: History-Annealed Planning with Time-Dependent Guidance for Autonomous Driving
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Diffusion_Forcing_Planner_History-Annealed_Planning_with_Time-Dependent_Guidance_for_Autonomous_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Diffusion_Forcing_Planner_History-Annealed_Planning_with_Time-Dependent_Guidance_for_Autonomous_CVPR_2026_paper.pdf

## Abstract-backed summary

Learning-based motion planners, despite recent progress, often suffer from temporal inconsistency.
Small perturbations across frames can accumulate into unstable trajectories, degrading comfort and
safety in closed-loop driving. Several methods attempt to inject history as a static conditioning
signal to stabilize outputs, only to induce the planner to copy historical patterns instead of
adapting to environment contexts. To address this limitation, we propose Diffusion Forcing Planner
(DFP), a diffusion-based planning framework driven by history-guided control. Specifically, DFP
decomposes the full trajectory into history, current and future segments, and assign independent
noise levels to each segment. The model jointly denoises the historical and the future segments,
enforcing a heterogeneous joint diffusion process. At inference, classifier-free guidance (CFG) is
applied to steer future sampling using annealed history in a controllable manner. Closed-loop
evaluation and comprehensive ablations on nuPlan show that DFP achieves competitive performance
while producing continuous, stable, and controllable motion plans in complex driving scenarios.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/multi-agent-reasoning|Multi-Agent Reasoning]]

## Source note

- [[sources/1334 - Diffusion Forcing Planner - History-Annealed Planning with Time-Dependent Guidance for Autonomous Driving]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Zehan, Li, Yaoyi, Zhang, Neng, Cai, Jia

