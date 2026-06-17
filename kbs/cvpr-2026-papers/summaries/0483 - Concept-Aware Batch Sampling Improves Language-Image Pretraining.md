---
doc_type: short
full_text: sources/0483 - Concept-Aware Batch Sampling Improves Language-Image Pretraining.md
---

# 0483. Concept-Aware Batch Sampling Improves Language-Image Pretraining

**Source type:** CVPR 2026 accepted paper
**Paper title:** Concept-Aware Batch Sampling Improves Language-Image Pretraining
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ghosh_Concept-Aware_Batch_Sampling_Improves_Language-Image_Pretraining_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ghosh_Concept-Aware_Batch_Sampling_Improves_Language-Image_Pretraining_CVPR_2026_paper.pdf

## Abstract-backed summary

What data should a vision-language model be trained on? To answer this question, many data curation
efforts center on the quality of a dataset. However, most of these existing methods are (i) offline,
i.e. they produce a static dataset from a set of predetermined filtering criteria, and (ii)
concept-agnostic, i.e. they use model-based filters which induce additional dataset bias. In this
work, we go beyond such offline, concept-agnostic methods and advocate for more flexible,
task-adaptive online concept-based curation. Our first contribution is DataConcept, a collection of
128M web-crawled image-text pairs annotated with fine-grained details about their concept
composition. Building on DataConcept, we introduce CABS (Concept-Aware Batch Sampling), a simple yet
effective batch-sampling framework that flexibly constructs batches on-the-fly based on specific
target distributions. We propose two variants: (i) Diversity Maximization, to curate batches with
the broadest coverage of available concepts, and (ii) CABS-FM (Frequency Maximization), to curate
batches with maximal object multiplicity. Through extensive evaluations with four visual backbones
and a suite of 28 benchmarks, we demonstrate that CABS significantly benefits Language-Image
Pretraining (LIP) and yields highly performant models on long-tailed evaluations. Overall, CABS
represents a strong open-source alternative to proprietary online curation algorithms, enabling
practitioners to define custom concept distributions that optimize for specific downstream tasks.
Both DataConcept and the source code for CABS will be made public.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0483 - Concept-Aware Batch Sampling Improves Language-Image Pretraining]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ghosh, Adhiraj, Udandarao, Vishaal, Nguyen, Thao, Farina, Matteo, Cherti, Mehdi, Jitsev, Jenia, Oh, Sewoong, Ricci, Elisa, Schmidt, Ludwig, Bethge, Matthias

