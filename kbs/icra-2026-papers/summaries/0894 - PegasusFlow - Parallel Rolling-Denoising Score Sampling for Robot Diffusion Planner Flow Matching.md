---
doc_type: short
full_text: sources/0894 - PegasusFlow - Parallel Rolling-Denoising Score Sampling for Robot Diffusion Planner Flow Matching.md
---

# 0894. PegasusFlow: Parallel Rolling-Denoising Score Sampling for Robot Diffusion Planner Flow Matching

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** PegasusFlow: Parallel Rolling-Denoising Score Sampling for Robot Diffusion Planner Flow Matching
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.08435v2
- PDF: https://arxiv.org/pdf/2509.08435v2

## Abstract-backed summary

Diffusion models offer powerful generative capabilities for robot trajectory planning, yet their
practical deployment on robots is hindered by a critical bottleneck: a reliance on imitation
learning from expert demonstrations. This paradigm is often impractical for specialized robots where
data is scarce and creates an inefficient, theoretically suboptimal training pipeline. To overcome
this, we introduce PegasusFlow, a hierarchical rolling-denoising framework that enables direct and
parallel sampling of trajectory score gradients from environmental interaction, completely bypassing
the need for expert data. Our core innovation is a novel sampling algorithm, Weighted Basis Function
Optimization (WBFO), which leverages spline basis representations to achieve superior sample
efficiency and faster convergence compared to traditional methods like MPPI. The framework is
embedded within a scalable, asynchronous parallel simulation architecture that supports massively
parallel rollouts for efficient data collection. Extensive experiments on trajectory optimization
and robotic navigation tasks demonstrate that our approach, particularly Action-Value WBFO (AVWBFO)
combined with a reinforcement learning warm-start, significantly outperforms baselines. In a
challenging barrier-crossing task, our method achieved a 100% success rate and was 18% faster than
the next-best method, validating its effectiveness for complex terrain locomotion planning.
https://masteryip.github.io/pegasusflow.github.io/

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/robot-interaction|Robot Interaction]]
- [[concepts/robot-navigation|Robot Navigation]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Source note

- [[sources/0894 - PegasusFlow - Parallel Rolling-Denoising Score Sampling for Robot Diffusion Planner Flow Matching]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Lei Ye, Haibo Gao, Peng Xu, Zhelin Zhang, Junqi Shan, Ao Zhang, Wei Zhang, Ruyi Zhou, Zongquan Deng, Liang Ding

