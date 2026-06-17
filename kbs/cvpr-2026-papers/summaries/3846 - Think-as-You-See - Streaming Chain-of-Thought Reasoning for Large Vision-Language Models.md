---
doc_type: short
full_text: sources/3846 - Think-as-You-See - Streaming Chain-of-Thought Reasoning for Large Vision-Language Models.md
---

# 3846. Think-as-You-See: Streaming Chain-of-Thought Reasoning for Large Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Think-as-You-See: Streaming Chain-of-Thought Reasoning for Large Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Think-as-You-See_Streaming_Chain-of-Thought_Reasoning_for_Large_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Think-as-You-See_Streaming_Chain-of-Thought_Reasoning_for_Large_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Large Vision Language Models (LVLMs) have demonstrated remarkable capabilities in Chain-of-Thought
(CoT) reasoning. However, existing LVLM reasoning paradigms only begin reasoning after the entire
video becomes available, introducing unnecessary latency and diminishing attention to early visual
cues in dynamic scenes. Inspired by the human ability to think while watching, we introduce a
streaming reasoning paradigm for LVLMs, where reasoning unfolds sequentially with incoming frames
and deepens after the full video is observed. We instantiate this paradigm through Think-as-You-See
(TaYS), a unified framework that enables LVLMs to reason while watching by integrating streaming CoT
generation, stream-constrained training, and stream-parallel inference. Specifically, TaYS employs
temporally aligned streaming reasoning units with precise CoT supervision, enforces ordered
reasoning via streaming attention masks and positional encodings, and utilizes a parallel KV caches
mechanism that decouples input encoding from reasoning generation, ensuring alignment and true
concurrency. We evaluate TaYS on the Qwen2.5-VL model family across representative video CoT tasks,
including event dynamics analysis, causal reasoning, and thematic understanding. Experimental
results show that TaYS achieves superior reasoning performance compared with batch-mode CoT, while
reducing pre-reasoning latency to under one second and overall answer delay by more than 50%. These
findings demonstrate the effectiveness of the streaming paradigm in enabling real-time, human-like
reasoning for LVLMs.

## Key concepts

- [[concepts/chain-of-thought-reasoning|Chain-of-Thought Reasoning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3846 - Think-as-You-See - Streaming Chain-of-Thought Reasoning for Large Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Jialiang, Tong, Junlong, Lin, Junyan, Wu, Hao, Sun, Yirong, Ma, Yunpu, Shen, Xiaoyu

