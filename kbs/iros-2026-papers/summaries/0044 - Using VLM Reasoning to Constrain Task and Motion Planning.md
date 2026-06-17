---
doc_type: short
full_text: sources/0044 - Using VLM Reasoning to Constrain Task and Motion Planning.md
---

# 0044. Using VLM Reasoning to Constrain Task and Motion Planning

**Source type:** IROS 2026 accepted arXiv paper
**Paper title:** Using VLM Reasoning to Constrain Task and Motion Planning
**Venue:** IROS 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.25548v2
- PDF: https://arxiv.org/pdf/2510.25548v2

## Abstract-backed summary

In task and motion planning, high-level task planning is done over an abstraction of the world to
enable efficient search in long-horizon robotics problems. However, the feasibility of these
task-level plans relies on the downward refinability of the abstraction into continuous motion. When
a domain's refinability is poor, task-level plans that appear valid may ultimately fail during
motion planning, requiring replanning and resulting in slower overall performance. Prior works
mitigate this by encoding refinement issues as constraints to prune infeasible task plans. However,
these approaches only add constraints upon refinement failure, expending significant search effort
on infeasible branches. We propose VIZ-COAST, a method of leveraging the common-sense spatial
reasoning of large pretrained Vision-Language Models to identify issues with downward refinement a
priori, bypassing the need to fix these failures during planning. Experiments on three challenging
TAMP domains show that our approach is able to extract plausible constraints from images and domain
descriptions, drastically reducing planning times and, in some cases, eliminating downward
refinement failures altogether, generalizing to a diverse range of instances from the broader
domain.

## Key concepts

- [[concepts/abstraction-continuous-motion|Abstraction Continuous Motion]]
- [[concepts/abstraction-world-enable-search|Abstraction World Enable Search]]
- [[concepts/high-level|High Level]]
- [[concepts/task-level|Task Level]]

## Source note

- [[sources/0044 - Using VLM Reasoning to Constrain Task and Motion Planning]]

## Notes

- The paper is an accepted IROS 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB.
- Authors: Muyang Yan, Miras Mengdibayev, Ardon Floros, Weihang Guo, Lydia E. Kavraki, Zachary Kingston

