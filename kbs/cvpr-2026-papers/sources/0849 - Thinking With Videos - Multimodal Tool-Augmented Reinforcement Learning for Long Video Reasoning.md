---
doc_type: source
venue: CVPR 2026
paper_index: 849
---

# 0849. Thinking With Videos: Multimodal Tool-Augmented Reinforcement Learning for Long Video Reasoning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Thinking_With_Videos_Multimodal_Tool-Augmented_Reinforcement_Learning_for_Long_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Thinking_With_Videos_Multimodal_Tool-Augmented_Reinforcement_Learning_for_Long_Video_CVPR_2026_paper.pdf
- Authors: Zhang, Haoji, Gu, Xin, Li, Jiawen, Ma, Chixiang, Bai, Sule, Zhang, Chubin, Zhang, Bowen, Zhou, Zhichao, He, Dongliang, Tang, Yansong
- Local PDF: not downloaded

## Linked summary

- [[summaries/0849 - Thinking With Videos - Multimodal Tool-Augmented Reinforcement Learning for Long Video Reasoning]]

## Concepts

- [[concepts/multimodal-chain-of-thought-reasoning|Multimodal Chain-of-Thought Reasoning]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-reasoning|Video Reasoning]]
- [[concepts/video-understanding|Video Understanding]]

## Abstract

The video reasoning ability of multimodal large language models (MLLMs) is crucial for downstream
tasks like video question answering and temporal grounding. While recent approaches have explored
text-based chain-of-thought (CoT) reasoning for MLLMs, these methods often suffer from limited
cross-modal interaction and increased hallucination, especially with longer videos or reasoning
chains. To address these challenges, we propose Video Intelligence via Tool-Augmented Learning
(VITAL), a novel end-to-end agentic video reasoning framework. With a visual toolbox, the model can
densely sample new video frames on demand and generate multimodal CoT for precise long video
reasoning. We observe that temporal grounding and question answering are mutually beneficial for
video understanding tasks. Therefore, we construct two high-quality multi-task video reasoning
datasets MTVR-CoT-72k for supervised fine-tuning and MTVR-RL-110k for reinforcement learning.
Moreover, we propose a Difficulty-aware Group Relative Policy Optimization algorithm (DGRPO) to
mitigate difficulty imbalance in multi-task reinforcement learning. Extensive experiments on eleven
challenging video understanding benchmarks demonstrate the advanced reasoning ability of VITAL,
outperforming existing methods in video question answering and temporal grounding tasks, especially
in long video scenarios. Code is available at https://github.com/zhang9302002/ThinkingWithVideos.

