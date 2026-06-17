---
doc_type: short
full_text: sources/0572 - Leveraging Verifier-Based Reinforcement Learning in Image Editing.md
---

# 0572. Leveraging Verifier-Based Reinforcement Learning in Image Editing

**Source type:** CVPR 2026 accepted paper
**Paper title:** Leveraging Verifier-Based Reinforcement Learning in Image Editing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_Leveraging_Verifier-Based_Reinforcement_Learning_in_Image_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_Leveraging_Verifier-Based_Reinforcement_Learning_in_Image_Editing_CVPR_2026_paper.pdf

## Abstract-backed summary

While Reinforcement Learning from Human Feedback (RLHF) has become a pivotal paradigm for
text-to-image generation, its application to image editing remains largely unexplored. A key
bottleneck is the lack of a robust general reward model for all editing tasks. Existing edit reward
models usually give overall scores without detailed checks, ignoring different instruction
requirements and causing biased rewards. To address this, we propose the Verifier-Based Reasoning
Reward Model (RRM), which breaks instructions into verifiable principles, evaluates the edited
images against each principle, and aggregates fine-grained scores to reduce hallucinations and
provide more interpretable criteria. To address this, we argue the key is to move from a simple
scorer to a reasoning verifier. We introduce Edit-R1, a framework to build a chain-of-thought (CoT)
verifier-based reasoning reward model (RRM) and leverage it into the downstream editing task. The
Edit-RRM breaks instructions into distinct principles, evaluates the edited image against each, and
aggregates these checks to provide an interpretable, fine-grained reward. To build such an RRM, we
first apply supervised fine-tuning (SFT) as a "cold-start" to generate CoT reward trajectories.
Then, we introduce Group Contrastive Preference Optimization (GCPO), a reinforcement learning
algorithm that leverages human pairwise preference data to reinforce our pointwise RRM. After
building the RRM, we use GRPO to train editing models with this non-differentiable yet powerful
reward model. Extensive experiments demonstrate that our Edit-RRM surpasses powerful VLMs such as
Seed-1.5-VL and Seed-1.6-VL as an editing-specific reward model, and we observe a clear scaling
trend, with performance consistently improving from 3B to 7B parameters. Moreover, Edit-R1 delivers
gains to editing models like FLUX.1-kontext, highlighting its effectiveness in enhancing image
editing.

## Key concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0572 - Leveraging Verifier-Based Reinforcement Learning in Image Editing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guo, Hanzhong, Wu, Jie, Liu, Jie, Gao, Yu, Ye, Zilyu, Yuan, Linxiao, Wang, Xionghui, Yu, Yizhou, Huang, Weilin

