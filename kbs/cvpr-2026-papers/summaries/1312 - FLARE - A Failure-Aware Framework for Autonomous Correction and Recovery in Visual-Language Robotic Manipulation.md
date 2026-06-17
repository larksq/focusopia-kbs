---
doc_type: short
full_text: sources/1312 - FLARE - A Failure-Aware Framework for Autonomous Correction and Recovery in Visual-Language Robotic Manipulation.md
---

# 1312. FLARE: A Failure-Aware Framework for Autonomous Correction and Recovery in Visual-Language Robotic Manipulation

**Source type:** CVPR 2026 accepted paper
**Paper title:** FLARE: A Failure-Aware Framework for Autonomous Correction and Recovery in Visual-Language Robotic Manipulation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_FLARE_A_Failure-Aware_Framework_for_Autonomous_Correction_and_Recovery_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_FLARE_A_Failure-Aware_Framework_for_Autonomous_Correction_and_Recovery_in_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language-Action Models (VLAs) have demonstrated significant promise in generalizing to
complex, long-horizon robotic manipulation tasks. However, their performance remains brittle, as
they are typically trained on trajectory-monotonic, failure-free demonstrations. This reliance on
"perfect" data leaves them unable to recover from common execution errors, such as a missed grasp, a
dropped object, or an unexpected collision. In this paper, we propose FLARE, a novel framework that
endows VLAs with robust error recovery capabilities through a "Retry" and "Reset" paradigm. First,
we introduce a "Retry" mechanism by injecting perturbation and bridging segments that decouple robot
pose from environment state into demonstrations, enabling the policy to autonomously handle
execution deviations. Second, to address critical, state-breaking (OOD) failures, we introduce a
"Reset" pipeline. We leverage an MLLM for offline failure analysis to automatically identify OOD
states from execution videos. This analysis enables the efficient, targeted collection of a small
library of object-centric "Reset" skills, which are trained to restore the environment to a
task-valid state. Our full framework integrates these learned policies. At inference, an online MLLM
monitor arbitrates between task execution and "Reset" skills. Experiments on challenging,
contact-rich manipulation tasks show our approach significantly improves task success and
robustness.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1312 - FLARE - A Failure-Aware Framework for Autonomous Correction and Recovery in Visual-Language Robotic Manipulation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Ganlong, Tang, Zijia, Chen, Xingping, Kuang, Zhanghui, Tian, Ye, Li, Guanbin

