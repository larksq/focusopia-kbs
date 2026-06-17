---
doc_type: short
full_text: sources/0673 - HMC - Learning Heterogeneous Meta-Control for Contact-Rich Loco-Manipulation.md
---

# 0673. HMC: Learning Heterogeneous Meta-Control for Contact-Rich Loco-Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** HMC: Learning Heterogeneous Meta-Control for Contact-Rich Loco-Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.14756v1
- PDF: https://arxiv.org/pdf/2511.14756v1

## Abstract-backed summary

Learning from real-world robot demonstrations holds promise for interacting with complex real-world
environments. However, the complexity and variability of interaction dynamics often cause purely
positional controllers to struggle with contacts or varying payloads. To address this, we propose a
Heterogeneous Meta-Control (HMC) framework for Loco-Manipulation that adaptively stitches multiple
control modalities: position, impedance, and hybrid force-position. We first introduce an interface,
HMC-Controller, for blending actions from different control profiles continuously in the torque
space. HMC-Controller facilitates both teleoperation and policy deployment. Then, to learn a robust
force-aware policy, we propose HMC-Policy to unify different controllers into a heterogeneous
architecture. We adopt a mixture-of-experts style routing to learn from large-scale position-only
data and fine-grained force-aware demonstrations. Experiments on a real humanoid robot show over 50%
relative improvement vs. baselines on challenging tasks such as compliant table wiping and drawer
opening, demonstrating the efficacy of HMC.

## Key concepts

- [[concepts/contact-rich|Contact Rich]]
- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/contact-rich-tasks|Contact Rich Tasks]]

## Source note

- [[sources/0673 - HMC - Learning Heterogeneous Meta-Control for Contact-Rich Loco-Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Lai Wei, Xuanbin Peng, Ri-Zhao Qiu, Tianshu Huang, Xuxin Cheng, Xiaolong Wang

