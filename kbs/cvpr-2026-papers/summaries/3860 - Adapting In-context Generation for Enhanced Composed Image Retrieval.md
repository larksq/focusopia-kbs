---
doc_type: short
full_text: sources/3860 - Adapting In-context Generation for Enhanced Composed Image Retrieval.md
---

# 3860. Adapting In-context Generation for Enhanced Composed Image Retrieval

**Source type:** CVPR 2026 accepted paper
**Paper title:** Adapting In-context Generation for Enhanced Composed Image Retrieval
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Adapting_In-context_Generation_for_Enhanced_Composed_Image_Retrieval_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Adapting_In-context_Generation_for_Enhanced_Composed_Image_Retrieval_CVPR_2026_paper.pdf

## Abstract-backed summary

As a challenge vision-language task, Composed Image Retrieval (CIR) aims to integrate information
from a bi-modal query (image + text) to retrieve target images. While supervised CIR has achieved
notable success in domain-specific scenarios, its reliance on manually annotated triplets restricts
its scalability and application. Zero-shot CIR alleviates this by leveraging unlabeled data or
automatically collected triplets, yet it often suffers from an intractable domain gap. To this end,
we shift the focus to developing robust CIR models under limited labeled data and propose
Domain-Adaptive In-context Generation (DAIG), which adapts the in-context capability of a pretrained
Text-to-Image (T2I) model to the target domain and the CIR task using few-shot samples and then
transforms the LLM-generated textual triplets into unbiased CIR triplets as additional training
data. After that, we present a two-stage framework applicable to any supervised CIR approach. The
first stage, Distributionally Robust Synthetic Pretraining (DRSP), perturbs visual features to
expand the distribution of synthetic data and improve training robustness on it. The second stage,
Fine-grained Real-world Adaptation (FRA), fine-tunes on manually annotated triplets by imposing an
angular margin on matching pairs to facilitate fine-grained learning. Experiments on two benchmarks
validate the effectiveness of our method, i.e., under both few-shot and fully supervised CIR
settings, DAIG yields substantial performance gains over CLIP4CIR, BLIP4CIR, and SPRC. The code is
available at \href https://github.com/JThuge/DAIG \color blue!37https://github.com/JThuge/DAIG .

## Key concepts

- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3860 - Adapting In-context Generation for Enhanced Composed Image Retrieval]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Haiwen, Chen, Zining, Liu, Delong, Hou, Zhaohui, Zhao, Zhicheng, Su, Fei

