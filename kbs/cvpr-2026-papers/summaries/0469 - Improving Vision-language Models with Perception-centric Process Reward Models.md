---
doc_type: short
full_text: sources/0469 - Improving Vision-language Models with Perception-centric Process Reward Models.md
---

# 0469. Improving Vision-language Models with Perception-centric Process Reward Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Improving Vision-language Models with Perception-centric Process Reward Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Min_Improving_Vision-language_Models_with_Perception-centric_Process_Reward_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Min_Improving_Vision-language_Models_with_Perception-centric_Process_Reward_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advancements in reinforcement learning with verifiable rewards (RLVR) have significantly
improved the complex reasoning ability of vision-language models (VLMs). However, its outcome-level
supervision is too coarse to diagnose and correct errors within the reasoning chain. To this end, we
propose Perceval, a process reward model (PRM) that enables token-level error grounding, which can
extract image-related claims from the response and compare them one by one with the visual evidence
in the image, ultimately returning claims that contain perceptual errors. Perceval is trained with
perception-intensive supervised training data. We then integrate Perceval into the RL training
process to train the policy models. Specifically, compared to traditional GRPO, which applies
sequence-level advantages, we apply token-level advantages by targeting penalties on hallucinated
spans identified by Perceval, thus enabling fine-grained supervision signals. In addition to
augmenting the training process, Perceval can also assist VLMs during the inference stage. Using
Perceval, we can truncate the erroneous portions of the model's response, and then either have the
model regenerate the response directly or induce the model to reflect on its previous output. This
process can be repeated multiple times to achieve test-time scaling. Experiments show significant
improvements on benchmarks from various domains across multiple reasoning VLMs trained with RL. For
test-time scaling, it also demonstrates consistent performance gains over other strategies, such as
major voting. Our code and data will be publicly released.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/0469 - Improving Vision-language Models with Perception-centric Process Reward Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Min, Yingqian, Zhou, Kun, Li, Yifan, Wu, Yuhuan, Peng, Han, Du, Yifan, Zhao, Wayne Xin, Yang, Min, Wen, Ji-Rong

