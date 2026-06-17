---
doc_type: short
full_text: sources/0024 - SenseSearch - Empowering Vision-Language Models with High-Resolution Agentic Search-Reasoning via Reinforcement Learning.md
---

# 0024. SenseSearch: Empowering Vision-Language Models with High-Resolution Agentic Search-Reasoning via Reinforcement Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** SenseSearch: Empowering Vision-Language Models with High-Resolution Agentic Search-Reasoning via Reinforcement Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chng_SenseSearch_Empowering_Vision-Language_Models_with_High-Resolution_Agentic_Search-Reasoning_via_Reinforcement_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chng_SenseSearch_Empowering_Vision-Language_Models_with_High-Resolution_Agentic_Search-Reasoning_via_Reinforcement_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-Language Models (VLMs) are limited by static knowledge and insufficient fine-grained visual
analysis, hindering their performance on knowledge-intensive and visually complex tasks. While
recent research has explored VLMs that employ external tools like search or cropping to enhance
model performance, they typically employ tools in isolation and lack the ability to coordinate
multiple tools effectively. To address this gap, we propose SenseSearch, the first agentic VLM for
search-reasoning that supports adaptive multi-tool coordination via reinforcement learning (RL).
Specifically, SenseSearch dynamically integrates the image search, text search, and image crop tools
to tackle fine-grained and knowledge-intensive visual understanding challenges. We first construct a
high-quality cold-start dataset to instill basic tool-usage behaviors. In the subsequent RL stage,
we introduce Batch-Normalized Group Sequence Policy Optimization (BN-GSPO) algorithm to enhance the
tool invocation and reasoning ability. To comprehensively evaluate the agentic VLMs on complex
visual tasks, we introduce the HR-MMSearch benchmark, the first search-oriented benchmark composed
of high-resolution images with knowledge-intensive and search-driven questions. Experiments
demonstrate that SenseSearch achieves state-of-the-art performance on open-source search and
fine-grained image understanding benchmarks, outperforming baselines by 19.18% on HR-MMSearch.
SenseSearch provides a promising path toward agentic VLMs with effective and robust tool invocation
capabilities. All code and data are released at https://github.com/OpenSenseNova/SenseNova-MARS.

## Key concepts

- [[concepts/agentic-search|Agentic Search]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0024 - SenseSearch - Empowering Vision-Language Models with High-Resolution Agentic Search-Reasoning via Reinforcement Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chng, Yong Xien, Hu, Tao, Tong, Wenwen, Li, Xueheng, Chen, Jiandong, Yu, Haojia, Lu, Jiefan, Guo, Hewei, Deng, Hanming, Xie, Chengjun, Huang, Gao, Lu, Lewei

