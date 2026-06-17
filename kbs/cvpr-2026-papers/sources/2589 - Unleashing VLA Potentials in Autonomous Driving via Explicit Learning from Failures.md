---
doc_type: source
venue: CVPR 2026
paper_index: 2589
---

# 2589. Unleashing VLA Potentials in Autonomous Driving via Explicit Learning from Failures

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Luo_Unleashing_VLA_Potentials_in_Autonomous_Driving_via_Explicit_Learning_from_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Luo_Unleashing_VLA_Potentials_in_Autonomous_Driving_via_Explicit_Learning_from_CVPR_2026_paper.pdf
- Authors: Luo, Yuechen, Li, Fang, Chen, Qimao, Xu, Shaoqing, Liu, Jiaxin, Song, Ziying, Yang, Zhi-xin, Wen, Fuxi
- Local PDF: not downloaded

## Linked summary

- [[summaries/2589 - Unleashing VLA Potentials in Autonomous Driving via Explicit Learning from Failures]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Vision-Language-Action (VLA) models for autonomous driving often hit a performance plateau during
Reinforcement Learning (RL) optimization. This stagnation arises from exploration capabilities
constrained by previous Supervised Fine-Tuning (SFT), leading to "persistent failures" in long-tail
scenarios. In these critical situations, all explored actions yield a zero-value driving score. This
information-sparse reward signals a failure, yet fails to identify its root cause--whether it is due
to incorrect planning, flawed reasoning, or poor trajectory execution. To address this limitation,
we propose **VLA** with **E**xplicit **L**earning from **F**ailures (**ELF-VLA**), a framework that
augments RL with structured diagnostic feedback. Instead of relying on a vague scalar reward, our
method produces detailed, interpretable reports that identify the specific failure mode. The VLA
policy then leverages this explicit feedback to generate a **Feedback-Guided Refinement**. By
injecting these corrected, high-reward samples back into the RL training batch, our approach
provides a targeted gradient, which enables the policy to solve critical scenarios that unguided
exploration cannot. Extensive experiments demonstrate that our method unlocks the latent
capabilities of VLA models, achieving state-of-the-art (SOTA) performance on the public Navsim
benchmark for overall PDMS, EPDMS score and high-level planning accuracy.

