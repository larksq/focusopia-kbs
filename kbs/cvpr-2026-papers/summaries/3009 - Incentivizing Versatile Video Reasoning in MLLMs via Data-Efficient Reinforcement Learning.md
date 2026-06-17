---
doc_type: short
full_text: sources/3009 - Incentivizing Versatile Video Reasoning in MLLMs via Data-Efficient Reinforcement Learning.md
---

# 3009. Incentivizing Versatile Video Reasoning in MLLMs via Data-Efficient Reinforcement Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Incentivizing Versatile Video Reasoning in MLLMs via Data-Efficient Reinforcement Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Incentivizing_Versatile_Video_Reasoning_in_MLLMs_via_Data-Efficient_Reinforcement_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Incentivizing_Versatile_Video_Reasoning_in_MLLMs_via_Data-Efficient_Reinforcement_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal Large Language Models (MLLMs) have made great progress in video understanding tasks.
However, when it comes to understanding complex or lengthy videos, MLLMs tend to overlook details or
produce hallucinations. To alleviate these issues, recent work has attempted to leverage
reinforcement learning (RL) to boost models' deep linguistic reasoning of complex videos. But these
methods have two main problems: First, the RL framework they used has unstable training, high
training costs, and is difficult to train satisfactory video reasoning models; Second, the
linguistic reasoning process is difficult to guarantee the reliability of visual information. To
alleviate these problems, we propose to use multimodal elements for reasoning, and we design a novel
framework to build and enhance versatile video reasoning capabilities on MLLMs. We carefully design
a multi-task cold start and multi-task reinforcement learning to improve the model's visual
perception and proficiency in multiple capabilities. In the inference phase, we leverage multimodal
reasoning and dynamic sampling to further improve the performance. We verified the efficiency of the
framework on a base MLLM (Qwen2-VL-7B-Base). Through cold-start with 3k data and reinforcement
learning training with 5k data, combined with inference design, our final model significantly
outperforms the base model on seven public video benchmarks, even surpassing and approaching the
state-of-the-art Instruct Models such as Qwen2.5-VL-7B-Instruct trained with large-scale data. Our
code will be available at https://github.com/Wang-Xiaodong1899/VideoReasoner.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-reasoning|Video Reasoning]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/3009 - Incentivizing Versatile Video Reasoning in MLLMs via Data-Efficient Reinforcement Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Xiaodong, Wu, Zhirong, Huang, Langling, Zheng, Yuxi, Peng, Peixi

