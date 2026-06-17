---
doc_type: short
full_text: sources/0572 - Goal-VLA - Image-Generative VLMs As Object-Centric World Models Empowering Zero-Shot Robot Manipulation.md
---

# 0572. Goal-VLA: Image-Generative VLMs As Object-Centric World Models Empowering Zero-Shot Robot Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Goal-VLA: Image-Generative VLMs As Object-Centric World Models Empowering Zero-Shot Robot Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2506.23919v3
- PDF: https://arxiv.org/pdf/2506.23919v3

## Abstract-backed summary

Generalization remains a fundamental challenge in robotic manipulation. To tackle this challenge,
recent Vision-Language-Action (VLA) models build policies on top of Vision-Language Models (VLMs),
seeking to transfer their open-world semantic knowledge. However, their zero-shot capability lags
significantly behind the base VLMs, as the instruction-vision-action data is too limited to cover
diverse scenarios, tasks, and robot embodiments. In this work, we present Goal-VLA, a zero-shot
framework that leverages Image-Generative VLMs as world models to generate desired goal states, from
which the target object pose is derived to enable generalizable manipulation. The key insight is
that object state representation is the golden interface, naturally separating a manipulation system
into high-level and low-level policies. This representation abstracts away explicit action
annotations, allowing the use of highly generalizable VLMs while simultaneously providing spatial
cues for training-free low-level control. To further improve robustness, we introduce a
Reflection-through-Synthesis process that iteratively validates and refines the generated goal image
before execution. Both simulated and real-world experiments demonstrate that our \name achieves
strong performance and inspiring generalizability in manipulation tasks. Supplementary materials are
available at https://nus-lins-lab.github.io/goalvlaweb/.

## Key concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/language-action-vla|Language Action VLA]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/zero-shot|Zero Shot]]

## Source note

- [[sources/0572 - Goal-VLA - Image-Generative VLMs As Object-Centric World Models Empowering Zero-Shot Robot Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Haonan Chen, Jingxiang Guo, Bangjun Wang, Tianrui Zhang, Xuchuan Huang, Boren Zheng, Yiwen Hou, Chenrui Tie, Jiajun Deng, Lin Shao

