---
doc_type: short
full_text: sources/0912 - DemoBot - Efficient Learning of Bimanual Manipulation with Dexterous Hands from Third-Person Human Videos.md
---

# 0912. DemoBot: Efficient Learning of Bimanual Manipulation with Dexterous Hands from Third-Person Human Videos

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** DemoBot: Efficient Learning of Bimanual Manipulation with Dexterous Hands from Third-Person Human Videos
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2601.01651v1
- PDF: https://arxiv.org/pdf/2601.01651v1

## Abstract-backed summary

This work presents DemoBot, a learning framework that enables a dual-arm, multi-finger robotic
system to acquire complex manipulation skills from a single unannotated RGB-D video demonstration.
The method extracts structured motion trajectories of both hands and objects from raw video data.
These trajectories serve as motion priors for a novel reinforcement learning (RL) pipeline that
learns to refine them through contact-rich interactions, thereby eliminating the need to learn from
scratch. To address the challenge of learning long-horizon manipulation skills, we introduce: (1)
Temporal-segment based RL to enforce temporal alignment of the current state with demonstrations;
(2) Success-Gated Reset strategy to balance the refinement of readily acquired skills and the
exploration of subsequent task stages; and (3) Event-Driven Reward curriculum with adaptive
thresholding to guide the RL learning of high-precision manipulation. The novel video processing and
RL framework successfully achieved long-horizon synchronous and asynchronous bimanual assembly
tasks, offering a scalable approach for direct skill acquisition from human videos.

## Key concepts

- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/manipulation-skills|Manipulation Skills]]

## Source note

- [[sources/0912 - DemoBot - Efficient Learning of Bimanual Manipulation with Dexterous Hands from Third-Person Human Videos]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Yucheng Xu, Xiaofeng Mao, Elle Miller, Xinyu Yi, Yang Li, Zhibin Li, Robert B. Fisher

