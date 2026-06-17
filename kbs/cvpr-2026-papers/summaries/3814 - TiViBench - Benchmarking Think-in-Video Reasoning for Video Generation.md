---
doc_type: short
full_text: sources/3814 - TiViBench - Benchmarking Think-in-Video Reasoning for Video Generation.md
---

# 3814. TiViBench: Benchmarking Think-in-Video Reasoning for Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** TiViBench: Benchmarking Think-in-Video Reasoning for Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_TiViBench_Benchmarking_Think-in-Video_Reasoning_for_Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_TiViBench_Benchmarking_Think-in-Video_Reasoning_for_Video_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

The rapid evolution of video generative models has shifted their focus from producing visually
plausible outputs to tackling tasks requiring physical plausibility and logical consistency.
However, despite recent breakthroughs such as Veo 3's chain-of-frames reasoning, it remains unclear
whether these models can exhibit reasoning capabilities similar to large language models (LLMs).
Existing benchmarks predominantly evaluate visual fidelity and temporal coherence, failing to
capture higher-order reasoning abilities. To bridge this gap, we propose **TiViBench**, a
hierarchical benchmark specifically designed to evaluate the reasoning capabilities of
image-to-video (I2V) generation models. TiViBench systematically assesses reasoning across four
dimensions: i) **Structural Reasoning & Search**, ii) **Spatial & Visual Pattern Reasoning**, iii)
**Symbolic & Logical Reasoning**, and iv) **Action Planning & Task Execution**, spanning 24 diverse
task scenarios across 3 difficulty levels. Through extensive evaluations, we show that commercial
models (*e.g.*, Sora 2, Veo 3.1) demonstrate stronger reasoning potential, while open-source models
reveal untapped potential that remains hindered by limited training scale and data diversity. To
further unlock this potential, we introduce **VideoTPO**, a simple yet effective test-time strategy
inspired by preference optimization. By performing LLM self-analysis on generated candidates to
identify strengths and weaknesses, VideoTPO significantly enhances reasoning performance without
requiring additional training, data, or reward models. Together, TiViBench and VideoTPO pave the way
for evaluating and advancing reasoning in video generation models, setting a foundation for future
research in this emerging field.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/video-reasoning|Video Reasoning]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/3814 - TiViBench - Benchmarking Think-in-Video Reasoning for Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Harold Haodong, Lan, Disen, Shu, Wen-Jie, Liu, Qingyang, Wang, Zihan, Chen, Sirui, Cheng, Wenkai, Chen, Kanghao, Zhang, Hongfei, Zhang, Zixin, Guo, Rongjin, Cheng, Yu, Chen, Ying-Cong

