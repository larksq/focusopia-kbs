---
doc_type: short
full_text: sources/1619 - FinPercep-RM - A Fine-grained Reward Model and Co-evolutionary Curriculum for RL-based Real-world Super-Resolution.md
---

# 1619. FinPercep-RM: A Fine-grained Reward Model and Co-evolutionary Curriculum for RL-based Real-world Super-Resolution

**Source type:** CVPR 2026 accepted paper
**Paper title:** FinPercep-RM: A Fine-grained Reward Model and Co-evolutionary Curriculum for RL-based Real-world Super-Resolution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_FinPercep-RM_A_Fine-grained_Reward_Model_and_Co-evolutionary_Curriculum_for_RL-based_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_FinPercep-RM_A_Fine-grained_Reward_Model_and_Co-evolutionary_Curriculum_for_RL-based_CVPR_2026_paper.pdf

## Abstract-backed summary

Inspired by the success of Reinforcement Learning with Human Feedback (RLHF) in image generation,
recent work has adapted reward-based learning to image super-resolution (ISR) by using Image Quality
Assessment (IQA) models as rewards. However, existing IQA models typically output only a single
global score and are insensitive to local, fine-grained distortions, allowing perceptually
undesirable artifacts to obtain spuriously high rewards and leading to reward hacking. To address
this issue, we propose FinPercep-RM, a fine-grained perceptual reward model built on an
encoder-decoder architecture that predicts both a global quality score and a Perceptual Degradation
Map for spatially localizing and quantifying local defects. We further introduce FGR-30k, a dataset
containing diverse and subtle distortions produced by real-world super-resolution models, to train
the reward model. While FinPercep-RM provides stronger supervision, its increased complexity also
makes generator policy learning unstable. We therefore develop a Co-evolutionary Curriculum Learning
(CCL) strategy, in which the reward model and the ISR model evolve synchronously: the reward signal
progressively increases in complexity, while the ISR model starts with simple global supervision for
fast convergence and gradually transitions to fine-grained rewards. This easy-to-hard design
stabilizes training and suppresses reward hacking. Extensive experiments across multiple ISR models
demonstrate improvements in both global quality and local realism. Code will be available at
https://github.com/lyd-2022/FinPercep-RM.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]

## Source note

- [[sources/1619 - FinPercep-RM - A Fine-grained Reward Model and Co-evolutionary Curriculum for RL-based Real-world Super-Resolution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Yidi, Fan, Zihao, Huang, Jie, Xiao, Jie, Li, Dong, Zhang, Wenlong, BAI, LEI, Fu, Xueyang, Zha, Zheng-jun

