---
doc_type: short
full_text: sources/2693 - Tutor-Student Reinforcement Learning - A Dynamic Curriculum for Robust Deepfake Detection.md
---

# 2693. Tutor-Student Reinforcement Learning: A Dynamic Curriculum for Robust Deepfake Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Tutor-Student Reinforcement Learning: A Dynamic Curriculum for Robust Deepfake Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lei_Tutor-Student_Reinforcement_Learning_A_Dynamic_Curriculum_for_Robust_Deepfake_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lei_Tutor-Student_Reinforcement_Learning_A_Dynamic_Curriculum_for_Robust_Deepfake_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Standard supervised training for deepfake detection treats all samples with uniform importance,
which can be suboptimal for learning robust and generalizable features. In this work, we propose a
novel Tutor-Student Reinforcement Learning (TSRL) framework to dynamically optimize the training
curriculum. Our method models the training process as a Markov Decision Process where a "Tutor"
agent learns to guide a "Student" (the deepfake detector). The Tutor, implemented as a Proximal
Policy Optimization (PPO) agent, observes a rich state representation for each training sample,
encapsulating not only its visual features but also its historical learning dynamics, such as EMA
loss and forgetting counts. Based on this state, the Tutor takes an action by assigning a continuous
weight (0-1) to the sample's loss, thereby dynamically re-weighting the training batch. The Tutor is
rewarded based on the Student's immediate performance change, specifically rewarding transitions
from incorrect to correct predictions. This strategy encourages the Tutor to learn a curriculum that
prioritizes high-value samples, such as hard-but-learnable examples, leading to a more efficient and
effective training process. We demonstrate that this adaptive curriculum improves the Student's
generalization capabilities against unseen manipulation techniques compared to traditional training
methods. Code is available at https://github.com/wannac1/TSRL

## Key concepts

- [[concepts/deepfake-detection|Deepfake Detection]]
- [[concepts/media-forensics|Media Forensics]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/synthetic-media-detection|Synthetic Media Detection]]

## Source note

- [[sources/2693 - Tutor-Student Reinforcement Learning - A Dynamic Curriculum for Robust Deepfake Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lei, Zhanhe, Wang, Zhongyuan, Cheng, Jikang, Huang, Baojin, Yang, Yuhong, Han, Zhen, Liang, Chao, Ye, Dengpan

