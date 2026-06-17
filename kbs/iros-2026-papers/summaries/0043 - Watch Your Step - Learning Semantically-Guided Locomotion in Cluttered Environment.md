---
doc_type: short
full_text: sources/0043 - Watch Your Step - Learning Semantically-Guided Locomotion in Cluttered Environment.md
---

# 0043. Watch Your Step: Learning Semantically-Guided Locomotion in Cluttered Environment

**Source type:** IROS 2026 accepted arXiv paper
**Paper title:** Watch Your Step: Learning Semantically-Guided Locomotion in Cluttered Environment
**Venue:** IROS 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.02657v2
- PDF: https://arxiv.org/pdf/2603.02657v2

## Abstract-backed summary

Although legged robots demonstrate impressive mobility on rough terrain, using them safely in
cluttered environments remains a challenge. A key issue is their inability to avoid stepping on
low-lying objects, such as high-cost small devices or cables on flat ground. This limitation arises
from a disconnection between high-level semantic understanding and low-level control, combined with
errors in elevation maps during real-world operation. To address this, we introduce SemLoco, a
Reinforcement Learning (RL) framework designed to avoid obstacles precisely in densely cluttered
environments. SemLoco uses a two-stage RL approach that combines both soft and hard constraints. It
performs pixel-wise foothold safety inference, which enables more accurate foot placement.
Additionally, SemLoco integrates semantic map, allowing it to assign traversability costs instead of
relying only on geometric data. SemLoco greatly reduces collisions and improves safety around
sensitive objects, enabling reliable navigation in situations where traditional controllers would
likely cause damage. Experimental results further show that SemLoco can be effectively applied to
more complex, unstructured real-world environments. A demo video can be view at
https://youtu.be/FSq-RSmIxOM.

## Key concepts

- [[concepts/address-this|Address This]]
- [[concepts/although-legged|Although Legged]]
- [[concepts/although-legged-robots|Although Legged Robots]]
- [[concepts/although-legged-robots-demonstrate|Although Legged Robots Demonstrate]]

## Source note

- [[sources/0043 - Watch Your Step - Learning Semantically-Guided Locomotion in Cluttered Environment]]

## Notes

- The paper is an accepted IROS 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB.
- Authors: Denan Liang, Yuan Zhu, Ruimeng Liu, Thien-Minh Nguyen, Shenghai Yuan, Lihua Xie

