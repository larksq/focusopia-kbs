---
doc_type: source
venue: CVPR 2026
paper_index: 433
---

# 0433. IF-Bench: Benchmarking and Enhancing MLLMs for Infrared Images with Generative Visual Prompting

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_IF-Bench_Benchmarking_and_Enhancing_MLLMs_for_Infrared_Images_with_Generative_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_IF-Bench_Benchmarking_and_Enhancing_MLLMs_for_Infrared_Images_with_Generative_CVPR_2026_paper.pdf
- Authors: Zhang, Tao, Hong, Yuyang, Xia, Yang, Ding, Kun, Zhang, Zeyu, Wang, Ying, Xiang, Shiming, Pan, Chunhong
- Local PDF: not downloaded

## Linked summary

- [[summaries/0433 - IF-Bench - Benchmarking and Enhancing MLLMs for Infrared Images with Generative Visual Prompting]]

## Concepts

- [[concepts/image-editing|Image Editing]]
- [[concepts/instruction-based-image-editing|Instruction-Based Image Editing]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Abstract

Recent advances in multimodal large language models (MLLMs) have led to impressive progress across
various benchmarks. However, their capability in understanding infrared images remains unexplored.
To address this gap, we introduce **IF-Bench**, the first high-quality benchmark designed for
evaluating multimodal understanding of infrared images. IF-Bench consists of 499 images sourced from
23 infrared datasets and 680 carefully curated visual question-answer pairs, covering 10 essential
dimensions of image understanding. Based on this benchmark, we systematically evaluate over 40
open-source and closed-source MLLMs, employing cyclic evaluation, bilingual assessment, and hybrid
judgment strategies to enhance the reliability of the results. Our analysis reveals how model scale,
architecture, and inference paradigms affect infrared image comprehension, providing valuable
insights for this area. Furthermore, we propose a training-free generative visual prompting
(**GenViP**) method, which leverages advanced image editing models to translate infrared images into
semantically and spatially aligned RGB counterparts, thereby mitigating domain distribution shifts.
Extensive experiments demonstrate that our method consistently yields significant performance
improvements across a wide range of MLLMs.

