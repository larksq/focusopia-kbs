---
doc_type: short
full_text: sources/2977 - SegMo - Co-Designing Content-Aware Sparsity and Locally-Cohesive Segment Parallelism for Efficient VLM Inference.md
---

# 2977. SegMo: Co-Designing Content-Aware Sparsity and Locally-Cohesive Segment Parallelism for Efficient VLM Inference

**Source type:** CVPR 2026 accepted paper
**Paper title:** SegMo: Co-Designing Content-Aware Sparsity and Locally-Cohesive Segment Parallelism for Efficient VLM Inference
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_SegMo_Co-Designing_Content-Aware_Sparsity_and_Locally-Cohesive_Segment_Parallelism_for_Efficient_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_SegMo_Co-Designing_Content-Aware_Sparsity_and_Locally-Cohesive_Segment_Parallelism_for_Efficient_CVPR_2026_paper.pdf

## Abstract-backed summary

Video Large Language Models (VideoLLMs) face a fundamental performance bottleneck: the token
explosion intrinsic to video inputs. The resulting O(N^2) prefill cost makes conventional
Transformer inference prohibitively expensive at scale. Existing attempts fall into a hard
accuracy-latency dilemma: naive sparsification risks losing essential temporal-spatial context,
whereas naive parallelization introduces substantial communication and memory overhead. To overcome
this impasse, we propose SegMo, a unified framework based on algorithm-system co-design that jointly
optimizes what to compute (sparsification) and how to compute it (parallelism). Driven by the
empirical discovery of Local Cohesion in VideoLLM attention, SegMo integrates two key components:
(1) Content-Aware Sparsification (CAS): A lightweight, hierarchical algorithm that first employs
Query Relevance for scene-level assessment, and then uses Temporal Redundancy for intra-scene static
redundancy pruning, to generate a precise, non-uniform computation load, ensuring accuracy. (2)
Locally-Cohesive Segment Parallelism (LSP): A novel paradigm that leverages attention locality to
partition the video at scene boundaries, using a lightweight Global Context Injection mechanism to
replace the massive communication and memory overheads of global attention. SegMo was validated
across LVBench, LongVideoBench, and Video-MME. Our CAS module improved accuracy by up to 12.00%.
When integrated with LSP, the full system (CAS + LSP) achieved a peak prefill acceleration of 3.55x,
while still maintaining a significant accuracy gain of up to 8.31%.

## Key concepts

- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-token-compression|Visual Token Compression]]

## Source note

- [[sources/2977 - SegMo - Co-Designing Content-Aware Sparsity and Locally-Cohesive Segment Parallelism for Efficient VLM Inference]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Haojuan, Tang, Ruohan, Cheng, Dongzhou, Zhang, Zongpu, Li, Jian, Wang, Jiaqi

