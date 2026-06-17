---
doc_type: short
full_text: sources/3644 - LongVT - Incentivizing "Thinking with Long Videos" via Native Tool Calling.md
---

# 3644. LongVT: Incentivizing "Thinking with Long Videos" via Native Tool Calling

**Source type:** CVPR 2026 accepted paper
**Paper title:** LongVT: Incentivizing "Thinking with Long Videos" via Native Tool Calling
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_LongVT_Incentivizing_Thinking_with_Long_Videos_via_Native_Tool_Calling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_LongVT_Incentivizing_Thinking_with_Long_Videos_via_Native_Tool_Calling_CVPR_2026_paper.pdf

## Abstract-backed summary

Large multimodal models (LMMs) have shown great potential for video reasoning with textual
Chain-of-Thought. However, they remain vulnerable to hallucinations, especially when processing
long-form videos where evidence is sparse and temporally dispersed. Inspired by how humans
comprehend long videos--by first skimming globally and then examining relevant clips for details--we
introduce LongVT, an end-to-end agentic framework that enables "Thinking with Long Videos" via
interleaved Multimodal Chain-of-Tool-Thought. Specifically, we exploit LMMs' inherent temporal
grounding ability as a native video cropping tool to zoom in on a specific video clip and resample
finer-grained video frames. This global-to-local reasoning loop continues until answers are grounded
in retrieved visual evidence. Given the scarcity of fine-grained question-answering (QA) data for
the long video reasoning task, we curate and release a data suite named VideoSIAH to facilitate both
training and evaluation. Specifically, our training dataset consists of 247.9K samples for
tool-integrated cold-start supervised fine-tuning, 1.6K samples for agentic reinforcement learning,
and 15.4K samples for agentic reinforcement fine-tuning. Our evaluation benchmark consists of 652 QA
pairs that are carefully curated through a semi-automatic data pipeline with human-in-the-loop
validation. With a meticulously designed three-stage training strategy and extensive empirical
validation, LongVT consistently outperforms existing strong baselines across four challenging
long-video understanding and reasoning benchmarks. Our code, data, and model weights are publicly
available at https://github.com/EvolvingLMMs-Lab/LongVT.

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-reasoning|Video Reasoning]]
- [[concepts/video-temporal-grounding|Video Temporal Grounding]]

## Source note

- [[sources/3644 - LongVT - Incentivizing "Thinking with Long Videos" via Native Tool Calling]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Zuhao, Wang, Sudong, Zhang, Kaichen, Wu, Keming, Leng, Sicong, Zhang, Yifan, Li, Bo, Qin, Chengwei, Lu, Shijian, Li, Xingxuan, Bing, Lidong

