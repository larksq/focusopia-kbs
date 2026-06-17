---
doc_type: short
full_text: sources/0823 - Concept Regions Matter - Benchmarking CLIP with a New Cluster-Importance Approach.md
---

# 0823. Concept Regions Matter: Benchmarking CLIP with a New Cluster-Importance Approach

**Source type:** CVPR 2026 accepted paper
**Paper title:** Concept Regions Matter: Benchmarking CLIP with a New Cluster-Importance Approach
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Agarwal_Concept_Regions_Matter_Benchmarking_CLIP_with_a_New_Cluster-Importance_Approach_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Agarwal_Concept_Regions_Matter_Benchmarking_CLIP_with_a_New_Cluster-Importance_Approach_CVPR_2026_paper.pdf

## Abstract-backed summary

Contrastive vision-language models (VLMs) such as CLIP achieve strong zero-shot recognition yet
remain vulnerable to spurious correlations, particularly background over-reliance. We introduce
Cluster-based Concept Importance (CCI), a novel interpretability method that uses CLIP's own patch
embeddings to group spatial patches into semantically coherent clusters, masking them, and
evaluating relative changes in model predictions. CCI sets a new state of the art on faithfulness
benchmarks, surpassing prior methods by large margins; for example, it yields more than a twofold
improvement on the deletion-AUC metric for MS COCO retrieval. We further propose that CCI when
combined with GroundedSAM, automatically categorizes predictions as foreground or background-driven,
providing a crucial diagnostic ability. Existing benchmarks such as CounterAnimals, however, rely
solely on accuracy and implicitly attribute all performance degradation to background correlations.
Our analysis shows this assumption to be incomplete, since many errors arise from viewpoint
variation, scale shifts, and fine-grained object confusions. To disentangle these effects, we
introduce COVAR, a benchmark that systematically varies object foregrounds and backgrounds.
Leveraging CCI with COVAR, we conduct a comprehensive evaluation of eighteen CLIP variants,
providing both methodological advances and empirical evidence that chart a path toward more robust
vision-language models.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0823 - Concept Regions Matter - Benchmarking CLIP with a New Cluster-Importance Approach]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Agarwal, Aishwarya, Karanam, Srikrishna, Gandhi, Vineet

