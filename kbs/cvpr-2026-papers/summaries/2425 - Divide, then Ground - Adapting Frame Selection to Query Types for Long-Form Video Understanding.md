---
doc_type: short
full_text: sources/2425 - Divide, then Ground - Adapting Frame Selection to Query Types for Long-Form Video Understanding.md
---

# 2425. Divide, then Ground: Adapting Frame Selection to Query Types for Long-Form Video Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Divide, then Ground: Adapting Frame Selection to Query Types for Long-Form Video Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Divide_then_Ground_Adapting_Frame_Selection_to_Query_Types_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Divide_then_Ground_Adapting_Frame_Selection_to_Query_Types_for_CVPR_2026_paper.pdf

## Abstract-backed summary

The application of Large Multimodal Models (LMMs) to long-form video understanding is constrained by
limited context lengths and the computationally prohibitive cost of processing dense video tokens.
Consequently, recent research has focused on query-aware frame selection, methods that often incur
significant computational overhead. This paper challenges the assumption that such complex search
mechanisms are universally necessary. We first identify and validate a query typology distinguishing
between global query and localized query. We demonstrate that while uniform sampling is both
effective and efficient for global queries, localized queries indeed necessitate query-aware
selection for optimal performance. Building on this insight, we propose DIG, a training-free frame
selection framework that adapts its strategy based on the query type. Specifically, DIG employs
efficient uniform sampling for global queries while activating a specialized pipeline to extract
query-relevant frames for localized queries. Experiments on three long-form video understanding
benchmarks demonstrate that DIG consistently outperforms existing baselines and robustly improves
LMM performance, even when scaling the input frame count to 256.

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/video-understanding|Video Understanding]]

## Source note

- [[sources/2425 - Divide, then Ground - Adapting Frame Selection to Query Types for Long-Form Video Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Jialuo, Li, Bin, Li, Jiahao, Lu, Yan

