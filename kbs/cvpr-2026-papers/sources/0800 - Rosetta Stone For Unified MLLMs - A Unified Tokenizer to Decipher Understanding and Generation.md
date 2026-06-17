---
doc_type: source
venue: CVPR 2026
paper_index: 800
---

# 0800. Rosetta Stone For Unified MLLMs: A Unified Tokenizer to Decipher Understanding and Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Sun_Rosetta_Stone_For_Unified_MLLMs_A_Unified_Tokenizer_to_Decipher_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Sun_Rosetta_Stone_For_Unified_MLLMs_A_Unified_Tokenizer_to_Decipher_CVPR_2026_paper.pdf
- Authors: Sun, Wenyu, Li, Hufei, Jin, Ruijin, Kong, Xiangheng, Jiang, Yuning
- Local PDF: not downloaded

## Linked summary

- [[summaries/0800 - Rosetta Stone For Unified MLLMs - A Unified Tokenizer to Decipher Understanding and Generation]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/visual-tokenization|Visual Tokenization]]

## Abstract

Major state-of-the-art unified tokenizers predominantly adopt pixel reconstruction and feature
alignment as pretext tasks, they leave key domains largely unexplored such as architecture,
supervised objectives and tasks interaction, potentially resulting in limited performance. We
systematically investigate the critical factors of a unified visual tokenizer and propose a novel
framework that strengthens synergy between understanding and generation in various aspects. Our
initial analysis focus on properties of frontier vision models, confirming inherent conflict in
contrastive learning style models for unifying generation and understanding, and demonstrate
distinct convergence behavior of codebooks. To address the above bottleneck, we hierarchically
decouple the conflicting proxy tasks, enriching the diversity of semantic features supervision to
enhance thesemantic and low-level capabilities. Subsequently, we further introduce
attention-prioritized mapping strategy, which guides fine-grained generation with powerful semantic
prior. Our method achieves rFID of 0.33 and zero-shot accuracy of 80.9% on ImageNet at 256x256
resolution, surpassing VILA-U by 7.6% and outperforms continuous embedding of SigLIP. When applied
to discrete unified MLLMs, our 7B model exceeds TokenFlow-13B by 3.1% in understanding and achieve
SOTA performance in GenAI-Bench and MJHQ-30K.

