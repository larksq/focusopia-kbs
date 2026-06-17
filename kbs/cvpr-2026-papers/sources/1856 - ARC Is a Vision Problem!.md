---
doc_type: source
venue: CVPR 2026
paper_index: 1856
---

# 1856. ARC Is a Vision Problem!

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_ARC_Is_a_Vision_Problem_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_ARC_Is_a_Vision_Problem_CVPR_2026_paper.pdf
- Authors: Hu, Keya, Cy, Ali, Qiu, Linlu, Ding, Xiaoman Delores, Wang, Runqian, Zhu, Yeyin Eva, Andreas, Jacob, He, Kaiming
- Local PDF: not downloaded

## Linked summary

- [[summaries/1856 - ARC Is a Vision Problem!]]

## Concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

The Abstraction and Reasoning Corpus (ARC) is designed to promote research on abstract reasoning, a
fundamental aspect of human intelligence. Common approaches to ARC treat it as a language-oriented
problem, addressed by large language models (LLMs) or recurrent reasoning models. However, although
the puzzle-like tasks in ARC are inherently visual, existing research has rarely approached the
problem from a vision-centric perspective. In this work, we formulate ARC within a vision paradigm,
framing it as an image-to-image translation problem. To incorporate visual priors, we represent the
inputs on a "canvas" that can be processed like natural images. It is then straightforward for us to
apply standard vision architectures, such as a vanilla Vision Transformer (ViT), to perform
image-to-image mapping. Our model is trained from scratch solely on ARC data and generalizes to
unseen tasks through test-time training. Our framework, termed Vision ARC (VARC), achieves 60.4%
accuracy on the ARC-1 benchmark, substantially outperforming existing methods that are also trained
from scratch. Our results are competitive with those of leading LLMs and close the gap to average
human performance.

