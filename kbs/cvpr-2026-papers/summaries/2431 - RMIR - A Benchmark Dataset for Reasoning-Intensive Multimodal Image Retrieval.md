---
doc_type: short
full_text: sources/2431 - RMIR - A Benchmark Dataset for Reasoning-Intensive Multimodal Image Retrieval.md
---

# 2431. RMIR: A Benchmark Dataset for Reasoning-Intensive Multimodal Image Retrieval

**Source type:** CVPR 2026 accepted paper
**Paper title:** RMIR: A Benchmark Dataset for Reasoning-Intensive Multimodal Image Retrieval
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_RMIR_A_Benchmark_Dataset_for_Reasoning-Intensive_Multimodal_Image_Retrieval_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_RMIR_A_Benchmark_Dataset_for_Reasoning-Intensive_Multimodal_Image_Retrieval_CVPR_2026_paper.pdf

## Abstract-backed summary

Current multimodal image retrieval benchmarks focus on relatively simple queries where target images
are either described directly or by simple composition with an input image. When retrieval requires
complex reasoning to determine the target image, the task becomes significantly more challenging,
yet standardized benchmarks for this setting do not exist. To fill this gap, we introduce RMIR, a
benchmark dataset of 1634 queries requiring reasoning across three categories: functional (object
affordances), temporal (time-based relationships), and causal (cause-effect reasoning). Each query
combines visual and textual inputs that demand robust visual understanding together with logical
inference, beyond surface-level matching, to identify correct target images. In addition to the
dataset itself, we present a pipeline to generate the dataset, which can be used to generate
additional reasoning-intensive retrieval data at scale. Evaluation of state-of-the-art models on
RMIR reveals significant performance gaps, with the best model achieving only 46.53% recall@20
averaged across reasoning categories. Our evaluation also shows that generative embedding models
with explicit reasoning substantially outperform discriminative approaches, with reasoning-aware
training proving more impactful than model scale. Our systematic analysis exposes fundamental
limitations in current multimodal retrieval systems and establishes RMIR as a challenging testbed
for developing multimodal, reasoning-capable retrieval models. Our dataset and code are available at
https://github.com/amazon-science/rmir

## Key concepts

- [[concepts/cross-modal-retrieval|Cross-Modal Retrieval]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]

## Source note

- [[sources/2431 - RMIR - A Benchmark Dataset for Reasoning-Intensive Multimodal Image Retrieval]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Yijiang, Kotian, Kunal, Marjaninejad, Ali, Friedenberg, Meir, Pavani, Kaushik, Dasgupta, Sunny

