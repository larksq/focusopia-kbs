---
doc_type: short
full_text: sources/0084 - StyleDoctor - Towards Specialist Reward Model for Style-centric Generation Tasks.md
---

# 0084. StyleDoctor: Towards Specialist Reward Model for Style-centric Generation Tasks

**Source type:** CVPR 2026 accepted paper
**Paper title:** StyleDoctor: Towards Specialist Reward Model for Style-centric Generation Tasks
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_StyleDoctor_Towards_Specialist_Reward_Model_for_Style-centric_Generation_Tasks_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_StyleDoctor_Towards_Specialist_Reward_Model_for_Style-centric_Generation_Tasks_CVPR_2026_paper.pdf

## Abstract-backed summary

Style generation has made significant progress through diffusion models. Recent efforts have
explored reinforcement learning with human-preference reward models to enhance diffusion models for
general downstream applications. However, we identify a critical limitation: existing
human-preference reward models struggle to effectively perceive image style, resulting in suboptimal
performance after reinforcement fine-tuning. To address this, we first introduce a large-scale style
reward modeling dataset comprising 400K paired samples spanning 1,000 diverse style categories,
augmented with textual instructions and style reward annotations. We then propose StyleDoctor, a
novel style perception reward model capable of jointly evaluating style consistency between paired
images and style-text alignment. StyleDoctor outperforms existing style perception models in both
style retrieval and generation tasks. Extensive quantitative and qualitative experiments demonstrate
the superiority of StyleDoctor over competing approaches, showcasing its efficiency and versatility
in style-conditioned generation. Dataset and code are available at StyleDoctor.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0084 - StyleDoctor - Towards Specialist Reward Model for Style-centric Generation Tasks]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Xilin, Xian, Xiaole, Yue, Xiangyu, Khan, Muhammad Haris

