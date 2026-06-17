---
doc_type: short
full_text: sources/4025 - CodeDance - A Dynamic Tool-integrated MLLM for Executable Visual Reasoning.md
---

# 4025. CodeDance: A Dynamic Tool-integrated MLLM for Executable Visual Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** CodeDance: A Dynamic Tool-integrated MLLM for Executable Visual Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Song_CodeDance_A_Dynamic_Tool-integrated_MLLM_for_Executable_Visual_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Song_CodeDance_A_Dynamic_Tool-integrated_MLLM_for_Executable_Visual_Reasoning_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent releases such as o3 highlight human-like "thinking with images" reasoning that combines tool
use with stepwise verification, yet most open-source approaches still rely on text-only chains,
rigid visual schemas, or single-step pipelines, limiting flexibility, interpretability, and
transferability on complex tasks. We introduce CodeDance, which explores executable code as a
general solver for visual reasoning. Unlike fixed-schema calls (e.g., only predicting bounding-box
coordinates), CodeDance defines, composes, and executes code to orchestrate multiple tools, compute
intermediate results, and render visual artifacts (e.g., boxes, lines, plots) that support
transparent, self-checkable reasoning. To guide this process, we introduce a reward for balanced and
adaptive tool calling, which balances exploration with efficiency and mitigates tool overuse.
Interestingly, beyond the expected capabilities taught by atomic supervision, we empirically observe
novel emergent behaviors during RL training: CodeDance demonstrates novel tool invocations, unseen
compositions, and cross-task transfer. These behaviors arise without task-specific fine-tuning,
suggesting a general and scalable mechanism for executable visual reasoning. Extensive experiments
across reasoning benchmarks (e.g., visual search, math, chart QA) show that CodeDance not only
consistently outperforms schema-driven and text-only baselines, but also surpasses closed models
such as GPT-4o and larger open-source models.

## Key concepts

- [[concepts/chart-understanding|Chart Understanding]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/4025 - CodeDance - A Dynamic Tool-integrated MLLM for Executable Visual Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Song, Qi, Li, Honglin, Yu, Yingchen, Zhou, Haoyi, Yang, Lin, Bai, Song, She, Qi, Huang, Zilong, Zhao, Yunqing

