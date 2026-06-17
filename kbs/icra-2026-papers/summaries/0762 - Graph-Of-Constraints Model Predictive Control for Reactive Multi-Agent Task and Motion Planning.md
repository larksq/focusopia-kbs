---
doc_type: short
full_text: sources/0762 - Graph-Of-Constraints Model Predictive Control for Reactive Multi-Agent Task and Motion Planning.md
---

# 0762. Graph-Of-Constraints Model Predictive Control for Reactive Multi-Agent Task and Motion Planning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Graph-Of-Constraints Model Predictive Control for Reactive Multi-Agent Task and Motion Planning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.18400v2
- PDF: https://arxiv.org/pdf/2603.18400v2

## Abstract-backed summary

Sequences of interdependent geometric constraints are central to many multi-agent Task and Motion
Planning (TAMP) problems. However, existing methods for handling such constraint sequences struggle
with partially ordered tasks and dynamic agent assignments. They typically assume static assignments
and cannot adapt when disturbances alter task allocations. To overcome these limitations, we
introduce Graph-of-Constraints Model Predictive Control (GoC-MPC), a generalized
sequence-of-constraints framework integrated with MPC. GoC-MPC naturally supports partially ordered
tasks, dynamic agent coordination, and disturbance recovery. By defining constraints over tracked 3D
keypoints, our method robustly solves diverse multi-agent manipulation tasks-coordinating agents and
adapting online from visual observations alone, without relying on training data or environment
models. Experiments demonstrate that GoC-MPC achieves higher success rates, significantly faster
TAMP computation, and shorter overall paths compared to recent baselines, establishing it as an
efficient and robust solution for multi-agent manipulation under real-world disturbances. Our
supplementary video and code can be found at https://sites.google.com/view/goc-mpc/home .

## Key concepts

- [[concepts/motion-planning|Motion Planning]]
- [[concepts/multi-agent|Multi Agent]]
- [[concepts/planning-control|Planning Control]]
- [[concepts/predictive-control|Predictive Control]]

## Source note

- [[sources/0762 - Graph-Of-Constraints Model Predictive Control for Reactive Multi-Agent Task and Motion Planning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Anastasios Manganaris, Jeremy Lu, Ahmed H. Qureshi, Suresh Jagannathan

