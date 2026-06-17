---
doc_type: source
venue: CVPR 2026
paper_index: 2933
---

# 2933. MMTIT-Bench: A Multilingual and Multi-Scenario Benchmark with Cognition-Perception-Reasoning Guided Text-Image Machine Translation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_MMTIT-Bench_A_Multilingual_and_Multi-Scenario_Benchmark_with_Cognition-Perception-Reasoning_Guided_Text-Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_MMTIT-Bench_A_Multilingual_and_Multi-Scenario_Benchmark_with_Cognition-Perception-Reasoning_Guided_Text-Image_CVPR_2026_paper.pdf
- Authors: Li, Gengluo, Zhang, Chengquan, Liang, Yupu, Shen, Huawen, Zhang, Yaping, Lyu, Pengyuan, Wang, Weinong, Wan, Xingyu, Zeng, Gangyan, Hu, Han, Ma, Can, Zhou, Yu
- Local PDF: not downloaded

## Linked summary

- [[summaries/2933 - MMTIT-Bench - A Multilingual and Multi-Scenario Benchmark with Cognition-Perception-Reasoning Guided Text-Image Machine Translation]]

## Concepts

- [[concepts/chain-of-thought-reasoning|Chain-of-Thought Reasoning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

End-to-end text-image machine translation (TIMT), which directly translates textual content in
images across languages, is crucial for real-world multilingual scene understanding. Despite
advances in vision-language large models (VLLMs), robustness across diverse visual scenes and
low-resource languages remains underexplored due to limited evaluation resources. We present
MMTIT-Bench, a human-verified multilingual and multi-scenario benchmark with 1,400 images spanning
fourteen non-English and non-Chinese languages and diverse settings such as documents, scenes, and
web images, enabling rigorous assessment of end-to-end TIMT. Beyond benchmarking, we study how
reasoning-oriented data design improves translation. Although recent VLLMs have begun to incorporate
long Chain-of-Thought (CoT) reasoning, effective thinking paradigms for TIMT are still immature:
existing designs either cascade parsing and translation in a sequential manner or focus on
language-only reasoning, overlooking the visual cognition central to VLLMs. We propose
Cognition-Perception-Reasoning for Translation (CPR-Trans), a data paradigm that integrates scene
cognition, text perception, and translation reasoning within a unified reasoning process. Using a
VLLM-driven data generation pipeline, CPR-Trans provides structured, interpretable supervision that
aligns perception with reasoning. Experiments on 3B and 7B models show consistent gains in accuracy
and interpretability. We will release MMTIT-Bench to promote the multilingual and multi-scenario
TIMT research upon acceptance.

