---
doc_type: short
full_text: sources/0742 - Learning Dexterous Manipulation with Quantized Hand State.md
---

# 0742. Learning Dexterous Manipulation with Quantized Hand State

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Learning Dexterous Manipulation with Quantized Hand State
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.17450v2
- PDF: https://arxiv.org/pdf/2509.17450v2

## Abstract-backed summary

Dexterous robotic hands enable robots to perform complex manipulations that require fine-grained
control and adaptability. Achieving such manipulation is challenging because the high degrees of
freedom tightly couple hand and arm motions, making learning and control difficult. Successful
dexterous manipulation relies not only on precise hand motions, but also on accurate spatial
positioning of the arm and coordinated arm-hand dynamics. However, most existing visuomotor policies
represent arm and hand actions in a single combined space, which often causes high-dimensional hand
actions to dominate the coupled action space and compromise arm control. To address this, we propose
DQ-RISE, which quantizes hand states to simplify hand motion prediction while preserving essential
patterns, and applies a continuous relaxation that allows arm actions to diffuse jointly with these
compact hand states. This design enables the policy to learn arm-hand coordination from data while
preventing hand actions from overwhelming the action space. Experiments show that DQ-RISE achieves
more balanced and efficient learning, paving the way toward structured and generalizable dexterous
manipulation. Project website: http://rise-policy.github.io/DQ-RISE/

## Key concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/manipulation-policies|Manipulation Policies]]
- [[concepts/manipulation-this|Manipulation This]]

## Source note

- [[sources/0742 - Learning Dexterous Manipulation with Quantized Hand State]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ying Feng, Hongjie Fang, Yinong He, Jingjing Chen, Chenxi Wang, Zihao He, Ruonan Liu, Cewu Lu

