---
doc_type: source
venue: CVPR 2026
paper_index: 1540
---

# 1540. ORIC: Benchmarking Object Recognition under Contextual Incongruity in Large Vision-Language Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_ORIC_Benchmarking_Object_Recognition_under_Contextual_Incongruity_in_Large_Vision-Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_ORIC_Benchmarking_Object_Recognition_under_Contextual_Incongruity_in_Large_Vision-Language_CVPR_2026_paper.pdf
- Authors: Li, Zhaoyang, Ling, Zhan, Zhou, Yuchen, Gong, Litian, Biyik, Erdem, Su, Hao
- Local PDF: not downloaded

## Linked summary

- [[summaries/1540 - ORIC - Benchmarking Object Recognition under Contextual Incongruity in Large Vision-Language Models]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Large Vision-Language Models (LVLMs) excel at captioning, visual question answering, and robotics by
combining vision and language, yet they often miss obvious objects or hallucinate nonexistent ones
in atypical scenes. We examine these failures through the lens of uncertainty, focusing on
contextual incongruity, where objects appear unexpectedly or fail to appear in expected contexts,
and show that such cases increase recognition difficulty for state-of-the- art LVLMs. To study this
regime, we introduce the Object Recognition in Incongruous Context (ORIC) framework, which
constructs incongruous object-context pairs through two complementary strategies: (1) LLM-guided
sampling to identify hard-to-recognize objects present in the image and (2) CLIP-guided sampling to
mine plausible but absent ones. Applied to MSCOCO, ORIC creates ORIC-Bench and ORIC-style training
data. Evaluating 18 LVLMs and 2 open-vocabulary detectors reveals significant degradation and bias
under incongruous contexts. Visual Reinforcement Fine-Tuning of Qwen3-VL-8B-Instruct on 600 ORIC
sam- ples improves performance on ORIC-Bench, AMBER, and HallusionBench. Overall, we show that
contextual incongruity is a key source of uncertainty and provide tools for more reliable LVLMs. The
dataset and code are publicly available at https://github.com/ZhaoyangLi-1/ORIC.

