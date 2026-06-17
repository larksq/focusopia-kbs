---
doc_type: short
full_text: sources/0657 - Feasibility-Guided Planning Over Multi-Specialized Locomotion Policies.md
---

# 0657. Feasibility-Guided Planning Over Multi-Specialized Locomotion Policies

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Feasibility-Guided Planning Over Multi-Specialized Locomotion Policies
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.07932v1
- PDF: https://arxiv.org/pdf/2602.07932v1

## Abstract-backed summary

Planning over unstructured terrain presents a significant challenge in the field of legged robotics.
Although recent works in reinforcement learning have yielded various locomotion strategies, planning
over multiple experts remains a complex issue. Existing approaches encounter several constraints:
traditional planners are unable to integrate skill-specific policies, whereas hierarchical learning
frameworks often lose interpretability and require retraining whenever new policies are added. In
this paper, we propose a feasibility-guided planning framework that successfully incorporates
multiple terrain-specific policies. Each policy is paired with a Feasibility-Net, which learned to
predict feasibility tensors based on the local elevation maps and task vectors. This integration
allows classical planning algorithms to derive optimal paths. Through both simulated and real-world
experiments, we demonstrate that our method efficiently generates reliable plans across diverse and
challenging terrains, while consistently aligning with the capabilities of the underlying policies.

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/planning-that|Planning That]]
- [[concepts/significant-challenge|Significant Challenge]]
- [[concepts/task-planning|Task Planning]]

## Source note

- [[sources/0657 - Feasibility-Guided Planning Over Multi-Specialized Locomotion Policies]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ying-Sheng Luo, Lu-Ching Wang, Hanjaya Mandala, Yu-Lun Chou, Guilherme Christmann, Yu-Chung Chen, Yung-Shun Chan, Chun-Yi Lee, Wei-Chao Chen

