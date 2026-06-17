---
doc_type: short
full_text: sources/1271 - MSJoE - Jointly Evolving MLLM and Sampler for Efficient Long-Form Video Understanding.md
---

# 1271. MSJoE: Jointly Evolving MLLM and Sampler for Efficient Long-Form Video Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** MSJoE: Jointly Evolving MLLM and Sampler for Efficient Long-Form Video Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tan_MSJoE_Jointly_Evolving_MLLM_and_Sampler_for_Efficient_Long-Form_Video_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tan_MSJoE_Jointly_Evolving_MLLM_and_Sampler_for_Efficient_Long-Form_Video_CVPR_2026_paper.pdf

## Abstract-backed summary

Efficiently understanding long-form videos remains a fundamental challenge for Multimodal Large
Language Models (MLLMs). In this paper, we present MLLM-Sampler Joint Evolution (MSJoE), a novel
framework that jointly evolves the MLLM and a lightweight key-frame sampler for efficient long-form
video understanding. MSJoE builds upon a key assumption that only a small subset of key-frames is
truly informative for answering each question to a video. Specifically, MSJoE first reasons out
several queries, which describe diverse visual perspectives relevant to the question. Then, these
queries interact with a frozen CLIP model to produce a query-frame similarity matrix. Finally, A
lightweight sampler predicts key-frame sampling weights from this matrix, selecting informative
frames, which are then fed into the MLLM for answer generation. Both the MLLM and sampler are
jointly optimized through reinforcement learning, enabling co-adaptation of query-reasoning,
frame-sampling, and key-frame understanding. A new long-video QA dataset containing 2.8k videos with
7k question-answer pairs is collected to support the training process. Extensive experiments on
VideoMME, LongVideoBench, LVBench, and MLVU show that MSJoE achieves 8.0% accuracy gain upon the
base MLLM, and 1.1% higher accuracy than strongest baseline method.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/1271 - MSJoE - Jointly Evolving MLLM and Sampler for Efficient Long-Form Video Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tan, Wenhui, Yu, Xiaoyi, Li, Jiaze, Chen, Yijing, Ju, Jianzhong, Luo, Zhenbo, Song, Ruihua, Luan, Jian

