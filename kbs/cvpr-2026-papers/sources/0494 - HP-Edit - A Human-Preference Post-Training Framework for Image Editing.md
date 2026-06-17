---
doc_type: source
venue: CVPR 2026
paper_index: 494
---

# 0494. HP-Edit: A Human-Preference Post-Training Framework for Image Editing

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_HP-Edit_A_Human-Preference_Post-Training_Framework_for_Image_Editing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_HP-Edit_A_Human-Preference_Post-Training_Framework_for_Image_Editing_CVPR_2026_paper.pdf
- Authors: Li, Fan, Wang, Chonghuinan, Lei, Lina, Qiu, Yuping, Xu, Jiaqi, Jiang, Jiaxiu, Qin, Xinran, Chen, Zhikai, Song, Fenglong, Wang, Zhixin, Pei, Renjing, Zuo, Wangmeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/0494 - HP-Edit - A Human-Preference Post-Training Framework for Image Editing]]

## Concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]

## Abstract

Common image editing tasks typically adopt powerful generative diffusion models as the leading
paradigm for real-world content editing. Meanwhile, although reinforcement learning (RL) methods
such as Diffusion-DPO and Flow-GRPO have further improved generation quality, efficiently applying
Reinforcement Learning from Human Feedback (RLHF) to diffusion-based editing remains largely
unexplored, due to a lack of scalable human-preference datasets and frameworks tailored to diverse
editing needs. To fill this gap, we propose HP-Edit, a post-training framework for Human
Preference-aligned Editing, and introduce RealPref-50K, a real-world dataset across eight common
tasks and balancing common object editing. Specifically, HP-Edit leverages a small amount of
human-preference scoring data and a pretrained visual large language model (VLM) to develop
HP-Scorer--an automatic, human preference-aligned evaluator. We then use HP-Scorer both to
efficiently build a scalable preference dataset and to serve as the reward function for
post-training the editing model. We also introduce RealPref-Bench, a benchmark for evaluating
real-world editing performance. Extensive experiments demonstrate that our approach significantly
enhances models such as Qwen-Image-Edit-2509, aligning their outputs more closely with human
preference.

