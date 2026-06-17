---
doc_type: short
full_text: sources/3558 - Resolving Evidence Sparsity - Agentic Context Engineering for Long-Document Understanding.md
---

# 3558. Resolving Evidence Sparsity: Agentic Context Engineering for Long-Document Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Resolving Evidence Sparsity: Agentic Context Engineering for Long-Document Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Resolving_Evidence_Sparsity_Agentic_Context_Engineering_for_Long-Document_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Resolving_Evidence_Sparsity_Agentic_Context_Engineering_for_Long-Document_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Document understanding is a long-standing practical task. Vision-Language Models (VLMs) have
gradually become a primary approach in this domain, demonstrating effective performance on
single-page tasks. However, their effectiveness diminishes when handling long documents. In such
scenarios, clues are often scattered across multiple pages and modalities, and redundancy from
lengthy inputs can impair the model's judgment. While retrieval-augmented generation mitigates this
issue by filtering for question-relevant content, the retrieved results still contain substantial
redundancy. To address these limitations, we propose SLEUTH, a multi-agent framework. Concretely,
SLEUTH orchestrates a retriever and four collaborative agents in a coarse-to-fine process. The
framework identifies key textual and visual clues within the retrieved pages, filters for salient
visual evidence such as tables and charts, and analyzes the query to devise a reasoning strategy. It
ultimately synthesizes a distilled, evidence-dense multimodal context to generate the final
prediction. SLEUTH is model-agnostic and scalable. When paired with advanced VLM backbones, it
consistently improves performance on multiple long-document benchmarks, achieving SOTA results.
Ablation studies verify each module's effectiveness and confirm the benefits of our hierarchical
refinement paradigm.

## Key concepts

- [[concepts/document-understanding|Document Understanding]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3558 - Resolving Evidence Sparsity - Agentic Context Engineering for Long-Document Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Keliang, Chen, Zizhi, Li, Mingcheng, Tang, Jingqun, Yang, Dingkang, Zhang, Lihua

