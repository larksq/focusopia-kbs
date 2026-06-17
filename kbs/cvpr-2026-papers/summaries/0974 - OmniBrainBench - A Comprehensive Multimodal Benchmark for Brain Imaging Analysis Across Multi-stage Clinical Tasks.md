---
doc_type: short
full_text: sources/0974 - OmniBrainBench - A Comprehensive Multimodal Benchmark for Brain Imaging Analysis Across Multi-stage Clinical Tasks.md
---

# 0974. OmniBrainBench: A Comprehensive Multimodal Benchmark for Brain Imaging Analysis Across Multi-stage Clinical Tasks

**Source type:** CVPR 2026 accepted paper
**Paper title:** OmniBrainBench: A Comprehensive Multimodal Benchmark for Brain Imaging Analysis Across Multi-stage Clinical Tasks
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Peng_OmniBrainBench_A_Comprehensive_Multimodal_Benchmark_for_Brain_Imaging_Analysis_Across_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_OmniBrainBench_A_Comprehensive_Multimodal_Benchmark_for_Brain_Imaging_Analysis_Across_CVPR_2026_paper.pdf

## Abstract-backed summary

Brain imaging analysis is crucial for diagnosing and treating brain disorders, and multimodal large
language models (MLLMs) are increasingly supporting it. However, current brain imaging visual
question-answering (VQA) benchmarks either cover a limited number of imaging modalities or are
restricted to coarse-grained pathological descriptions, hindering a comprehensive assessment of
MLLMs across the full clinical continuum. To address these, we introduce OmniBrainBench, the first
comprehensive multimodal VQA benchmark specifically designed to assess the multimodal comprehension
capabilities of MLLMs in brain imaging analysis with closed- and open-ended evaluations.
OmniBrainBench comprises 15 distinct brain imaging modalities collected from 30 verified medical
sources, yielding 9,527 validated VQA pairs and 31,706 images. It simulates clinical workflows and
encompasses 15 multi-stage clinical tasks rigorously validated by a professional radiologist.
Evaluations of 24 state-of-the-art models, including open-source general-purpose, medical, and
proprietary MLLMs, highlight the substantial challenges posed by OmniBrainBench. Experiments reveal
that proprietary MLLMs like Gemini-2.5-Pro (66.58%) outperform open-source and medical MLLMs yet lag
far behind physicians (91.35%), while medical MLLMs show wide variance in closed- and open-ended
VQA. Open-source general-purpose MLLMs generally trail but excel in specific tasks, and all MLLMs
fall short in complex preoperative reasoning, revealing a critical visual-to-clinical gap.
OmniBrainBench establishes a new standard to assess MLLMs in brain imaging analysis, highlighting
the gaps against physicians. We publicly release our benchmark and code at link.

## Key concepts

- [[concepts/brain-imaging-analysis|Brain Imaging Analysis]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0974 - OmniBrainBench - A Comprehensive Multimodal Benchmark for Brain Imaging Analysis Across Multi-stage Clinical Tasks]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Peng, Zhihao, Wang, Cheng, Liu, Shengyuan, Liang, Zhiying, Ye, Zanting, Ju, Min Jie, Woo, Peter YM, Yuan, Yixuan

