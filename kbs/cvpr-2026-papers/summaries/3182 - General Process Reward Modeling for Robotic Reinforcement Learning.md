---
doc_type: short
full_text: sources/3182 - General Process Reward Modeling for Robotic Reinforcement Learning.md
---

# 3182. General Process Reward Modeling for Robotic Reinforcement Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** General Process Reward Modeling for Robotic Reinforcement Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tan_General_Process_Reward_Modeling_for_Robotic_Reinforcement_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tan_General_Process_Reward_Modeling_for_Robotic_Reinforcement_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

The primary obstacle for applying reinforcement learning (RL) to real-world robotics is the design
of effective reward functions. While recently learning-based Process Reward Models (PRMs) are a
promising direction, they are often hindered by two fundamental limitations: their reward models
lack step-aware understanding and rely on single-view perception, leading to unreliable assessments
of fine-grained manipulation progress; and their reward shaping procedures are theoretically
unsound, often inducing a semantic trap that misguides policy optimization. To address these, we
introduce Dopamine-Reward, a novel reward modeling method for learning a general-purpose, step-aware
process reward model from multi-view inputs. At its core is our General Reward Model (GRM), trained
on a vast 3,400+ hour dataset, which leverages Step-wise Reward Discretization for structural
understanding and Multi-Perspective Reward Fusion to overcome perceptual limitations. Building upon
Dopamine-Reward, we propose Dopamine-RL, a robust policy learning framework that employs a
theoretically-sound Policy-Invariant Reward Shaping method, which enables the agent to leverage
dense rewards for efficient self-improvement without altering the optimal policy, thereby
fundamentally avoiding the semantic trap. Extensive experiments across diverse simulated and
real-world tasks validate our approach. GRM achieves state-of-the-art accuracy in reward assessment,
and Dopamine-RL built on GRM significantly improves policy learning efficiency. For instance, after
GRM is adapted to a new task in a one-shot manner from a single expert trajectory, the resulting
reward model enables Dopamine-RL to improve the policy from near-zero to 95% success with only 150
online rollouts (approximately 1 hour of real robot interaction), while retaining strong
generalization across tasks.

## Key concepts

- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/3182 - General Process Reward Modeling for Robotic Reinforcement Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tan, Huajie, Chen, Sixiang, Xu, Yijie, Wang, Zixiao, Chi, Cheng, Ji, Yuheng, Lyu, Yaoxu, Zhao, Zhongxia, Chen, Xiansheng, Co, Peterson, Xie, Shaoxuan, Yao, Guocai, Wang, Pengwei, Wang, Zhongyuan, Zhang, Shanghang

