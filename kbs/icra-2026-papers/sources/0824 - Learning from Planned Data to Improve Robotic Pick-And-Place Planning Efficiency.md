---
doc_type: source
venue: ICRA 2026
paper_index: 824
---

# 0824. Learning from Planned Data to Improve Robotic Pick-And-Place Planning Efficiency

## Provenance

- arXiv: http://arxiv.org/abs/2506.15920v1
- PDF: https://arxiv.org/pdf/2506.15920v1
- Authors: Liang Qin, Weiwei Wan, Jun Takahashi, Ryo Negishi, Masaki Matsushita, Kensuke Harada
- Local PDF: not downloaded

## Linked summary

- [[summaries/0824 - Learning from Planned Data to Improve Robotic Pick-And-Place Planning Efficiency]]

## Concepts

- [[concepts/control-robotic|Control Robotic]]
- [[concepts/planning-that|Planning That]]
- [[concepts/task-planning|Task Planning]]
- [[concepts/work-proposes|Work Proposes]]

## Abstract

This work proposes a learning method to accelerate robotic pick-and-place planning by predicting
shared grasps. Shared grasps are defined as grasp poses feasible to both the initial and goal object
configurations in a pick-and-place task. Traditional analytical methods for solving shared grasps
evaluate grasp candidates separately, leading to substantial computational overhead as the candidate
set grows. To overcome the limitation, we introduce an Energy-Based Model (EBM) that predicts shared
grasps by combining the energies of feasible grasps at both object poses. This formulation enables
early identification of promising candidates and significantly reduces the search space. Experiments
show that our method improves grasp selection performance, offers higher data efficiency, and
generalizes well to unseen grasps and similarly shaped objects.

