---
doc_type: short
full_text: sources/2193 - Understanding the Role of Hallucination in Reinforcement Post-Training of Multimodal Reasoning Models.md
---

# 2193. Understanding the Role of Hallucination in Reinforcement Post-Training of Multimodal Reasoning Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Understanding the Role of Hallucination in Reinforcement Post-Training of Multimodal Reasoning Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Understanding_the_Role_of_Hallucination_in_Reinforcement_Post-Training_of_Multimodal_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Understanding_the_Role_of_Hallucination_in_Reinforcement_Post-Training_of_Multimodal_CVPR_2026_paper.pdf

## Abstract-backed summary

The recent success of reinforcement learning (RL) in large reasoning models has inspired the growing
adoption of RL for post-training Multimodal Large Language Models (MLLMs) to enhance their visual
reasoning capabilities. Although many studies have reported improved performance, it remains unclear
whether RL training truly enables models to learn from visual information. In this work, we propose
the Hallucination-as-Cue Framework, an analytical framework designed to investigate the effects of
RL-based post-training on multimodal reasoning models from the perspective of model hallucination.
Specifically, we introduce hallucination-inductive, modality-specific corruptions that remove or
replace essential information required to derive correct answers, thereby forcing the model to
reason by hallucination. By applying these corruptions during both training and evaluation, our
framework provides a unique perspective for diagnosing RL training dynamics and understanding the
intrinsic properties of datasets. Through extensive experiments and analyses across multiple
multimodal reasoning benchmarks, we reveal that the role of model hallucination for RL-training is
more significant than previously recognized. For instance, we find that RL post-training under
purely hallucination-inductive settings can still significantly improve models' reasoning
performance, and in some cases even outperform standard training. These findings challenge
prevailing assumptions about MLLM reasoning training and motivate the development of more
modality-aware RL-based training designs.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-hallucination|Multimodal Hallucination]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]

## Source note

- [[sources/2193 - Understanding the Role of Hallucination in Reinforcement Post-Training of Multimodal Reasoning Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Gengwei, Peng, Jie, Tan, Zhen, Qiu, Mufan, Mahjoub, Hossein Nourkhiz, Tadiparthi, Vaishnav, Lee, Kwonjoon, Zhang, Yanyong, Chen, Tianlong

