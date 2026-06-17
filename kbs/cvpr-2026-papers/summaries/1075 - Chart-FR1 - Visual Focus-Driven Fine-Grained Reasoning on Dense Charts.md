---
doc_type: short
full_text: sources/1075 - Chart-FR1 - Visual Focus-Driven Fine-Grained Reasoning on Dense Charts.md
---

# 1075. Chart-FR1: Visual Focus-Driven Fine-Grained Reasoning on Dense Charts

**Source type:** CVPR 2026 accepted paper
**Paper title:** Chart-FR1: Visual Focus-Driven Fine-Grained Reasoning on Dense Charts
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Pan_Chart-FR1_Visual_Focus-Driven_Fine-Grained_Reasoning_on_Dense_Charts_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Pan_Chart-FR1_Visual_Focus-Driven_Fine-Grained_Reasoning_on_Dense_Charts_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal large language models (MLLMs) have shown considerable potential in chart understanding
and reasoning tasks. However, they still struggle with high information density (HID) charts
characterized by multiple subplots, legends, and dense annotations due to three major challenges:
(1) limited fine-grained perception results in the omission of critical visual cues; (2) redundant
or noisy visual information undermines the performance of multimodal reasoning; (3) lack of adaptive
deep reasoning relative to the amount of visual information. To tackle these challenges, we present
a novel focus-driven fine-grained chart reasoning model, Chart-FR1, to improve perception, focusing
efficiency, and adaptive deep reasoning on HID charts. Specifically, we propose Focus-CoT, a visual
focusing chain-of-thought that enhances fine-grained perception by explicitly linking reasoning
steps to key visual cues, such as local image regions and OCR signals. Building on this, we
introduce Focus-GRPO, a focus-driven reinforcement learning algorithm with an information-efficiency
reward that compresses redundant visual information for efficient focusing, and an adaptive KL
penalty mechanism that enables flexible control over reasoning depth as more visual cues are
discovered. Furthermore, to fill the gap in benchmarks for HID charts, we build HID-Chart, a
challenging benchmark with an information-density metric designed to evaluate fine-grained chart
reasoning capabilities. Extensive experiments on multiple chart benchmarks demonstrate that
Chart-FR1 outperforms state-of-the-art MLLMs in chart understanding and reasoning. Code is available
at https://github.com/phkhub/Chart-FR1.

## Key concepts

- [[concepts/chart-understanding|Chart Understanding]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]

## Source note

- [[sources/1075 - Chart-FR1 - Visual Focus-Driven Fine-Grained Reasoning on Dense Charts]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Pan, Hongkun, Wu, Yuwei, Hong, Wanyi, Hu, Shenghui, Yan, Qitong, Yang, Yi, Han, Rufei, Zhou, Changju, Zhu, Minfeng, Han, Dongming, Chen, Wei

