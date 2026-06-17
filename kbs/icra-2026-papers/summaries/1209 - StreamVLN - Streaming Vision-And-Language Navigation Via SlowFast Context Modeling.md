---
doc_type: short
full_text: sources/1209 - StreamVLN - Streaming Vision-And-Language Navigation Via SlowFast Context Modeling.md
---

# 1209. StreamVLN: Streaming Vision-And-Language Navigation Via SlowFast Context Modeling

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** StreamVLN: Streaming Vision-And-Language Navigation Via SlowFast Context Modeling
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2507.05240v1
- PDF: https://arxiv.org/pdf/2507.05240v1

## Abstract-backed summary

Vision-and-Language Navigation (VLN) in real-world settings requires agents to process continuous
visual streams and generate actions with low latency grounded in language instructions. While
Video-based Large Language Models (Video-LLMs) have driven recent progress, current VLN methods
based on Video-LLM often face trade-offs among fine-grained visual understanding, long-term context
modeling and computational efficiency. We introduce StreamVLN, a streaming VLN framework that
employs a hybrid slow-fast context modeling strategy to support multi-modal reasoning over
interleaved vision, language and action inputs. The fast-streaming dialogue context facilitates
responsive action generation through a sliding-window of active dialogues, while the slow-updating
memory context compresses historical visual states using a 3D-aware token pruning strategy. With
this slow-fast design, StreamVLN achieves coherent multi-turn dialogue through efficient KV cache
reuse, supporting long video streams with bounded context size and inference cost. Experiments on
VLN-CE benchmarks demonstrate state-of-the-art performance with stable low latency, ensuring
robustness and efficiency in real-world deployment. The project page is:
\href{https://streamvln.github.io/}{https://streamvln.github.io/}.

## Key concepts

- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]
- [[concepts/language-instructions|Language Instructions]]
- [[concepts/natural-language-instructions|Natural Language Instructions]]

## Source note

- [[sources/1209 - StreamVLN - Streaming Vision-And-Language Navigation Via SlowFast Context Modeling]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Meng Wei, Chenyang Wan, Xiqian Yu, Tai Wang, Yuqiang Yang, Xiaohan Mao, Chenming Zhu, Wenzhe Cai, Hanqing Wang, Yilun Chen, Xihui Liu, Jiangmiao Pang

