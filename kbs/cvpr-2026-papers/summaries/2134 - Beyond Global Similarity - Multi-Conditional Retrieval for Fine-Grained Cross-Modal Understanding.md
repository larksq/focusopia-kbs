---
doc_type: short
full_text: sources/2134 - Beyond Global Similarity - Multi-Conditional Retrieval for Fine-Grained Cross-Modal Understanding.md
---

# 2134. Beyond Global Similarity: Multi-Conditional Retrieval for Fine-Grained Cross-Modal Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond Global Similarity: Multi-Conditional Retrieval for Fine-Grained Cross-Modal Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lu_Beyond_Global_Similarity_Multi-Conditional_Retrieval_for_Fine-Grained_Cross-Modal_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lu_Beyond_Global_Similarity_Multi-Conditional_Retrieval_for_Fine-Grained_Cross-Modal_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in multimodal large language models (MLLMs) have substantially expanded the
capabilities of multimodal retrieval, enabling systems to align and retrieve information across
visual and textual modalities. Yet, existing benchmarks largely focus on coarse-grained or
single-condition alignment, overlooking real-world scenarios where user queries specify multiple
interdependent constraints across modalities. To bridge this gap, we introduce MCMR
(Multi-Conditional Multimodal Retrieval): a large-scale benchmark designed to evaluate fine-grained,
multi-condition cross-modal retrieval under natural-language queries. MCMR spans five product
domains: upper and bottom clothing, jewelry, shoes, and furniture. It also preserves rich long-form
metadata essential for compositional matching. Each query integrates complementary visual and
textual attributes, requiring models to jointly satisfy all specified conditions for relevance. We
benchmark a diverse suite of MLLM-based multimodal retrievers and vision-language rerankers to
assess their condition-aware reasoning abilities. Experimental results reveal: (i) distinct modality
asymmetries across models; (ii) visual cues dominate early-rank precision, while textual metadata
stabilizes long-tail ordering; and (iii) MLLM-based pointwise rerankers markedly improve
fine-grained matching by explicitly verifying query-candidate consistency. Overall, MCMR establishes
a challenging and diagnostic benchmark for advancing multimodal retrieval toward compositional,
constraint-aware, and interpretable understanding. Our code and dataset is available at
https://github.com/EIT-NLP/MCMR

## Key concepts

- [[concepts/cross-modal-retrieval|Cross-Modal Retrieval]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/2134 - Beyond Global Similarity - Multi-Conditional Retrieval for Fine-Grained Cross-Modal Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lu, Xuan, Li, Kangle, Huang, Haohang, Meng, Rui, Zeng, Wenjun, Shen, Xiaoyu

