---
doc_type: short
full_text: sources/1410 - Thinking with Programming Vision - Towards a Unified View for Thinking with Images.md
---

# 1410. Thinking with Programming Vision: Towards a Unified View for Thinking with Images

**Source type:** CVPR 2026 accepted paper
**Paper title:** Thinking with Programming Vision: Towards a Unified View for Thinking with Images
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_Thinking_with_Programming_Vision_Towards_a_Unified_View_for_Thinking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_Thinking_with_Programming_Vision_Towards_a_Unified_View_for_Thinking_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal large language models (MLLMs) that "think with images" can interactively use tools to
reason about visual inputs, but current approaches often rely on a narrow set of tools with limited
real-world necessity and scalability. In this work, we first reveal a critical and previously
overlooked weakness: even state-of-the-art MLLMs are surprisingly brittle, showing significant
performance degradation on images with simple orientation changes, underscoring the need for more
robust tool-based reasoning. To address this, we propose CodeVision, a flexible and scalable
"code-as-tool" framework where the model generates code as a universal interface to invoke any image
operation, moving beyond fixed tool registries. We train our model using a two-stage methodology,
beginning with Supervised Fine-Tuning (SFT) on a high-quality dataset curated for complex,
multi-turn tool composition and error recovery, followed by Reinforcement Learning (RL) with a dense
process reward function to encourage strategic and efficient tool use. To facilitate this research,
we construct new SFT and RL datasets and introduce a challenging new benchmark suite designed to
rigorously evaluate robustness to orientation changes and multi-tool reasoning. Experiments on
Qwen2.5-VL and Qwen3-VL series show that our approach significantly improves model performance and
fosters emergent capabilities such as flexible tool composition, efficient chained execution, and
robust error recovery from runtime feedback. Code is available at
https://github.com/ByteDance-BandAI/CodeVision.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1410 - Thinking with Programming Vision - Towards a Unified View for Thinking with Images]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guo, Zirun, Hong, Minjie, Zhang, Feng, Jia, Kai, Jin, Tao

