---
doc_type: short
full_text: sources/0525 - Probabilistic Prompt Adaptation for Unified Image Aesthetics and Quality Assessment.md
---

# 0525. Probabilistic Prompt Adaptation for Unified Image Aesthetics and Quality Assessment

**Source type:** CVPR 2026 accepted paper
**Paper title:** Probabilistic Prompt Adaptation for Unified Image Aesthetics and Quality Assessment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hara_Probabilistic_Prompt_Adaptation_for_Unified_Image_Aesthetics_and_Quality_Assessment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hara_Probabilistic_Prompt_Adaptation_for_Unified_Image_Aesthetics_and_Quality_Assessment_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in vision-language foundation models have enabled text-driven evaluation of image
aesthetics and visual quality. However, existing models are typically optimized for fixed prompts or
specific datasets, limiting their adaptability to diverse evaluation criteria. This paper presents
Probabilistic Prompt Adaptation (PPA), a unified probabilistic framework that flexibly predicts
aesthetic and quality scores conditioned on arbitrary text prompts. PPA formulates score prediction
as a mixture over prompts, dynamically estimating prompt suitability based on both image content and
task context. By marginalizing over prompts pre-sampled from a large language model (LLM), it
enables annotation-free training using only triplets of task, image, and score. Experiments across
multiple IAA and IQA benchmarks demonstrate that PPA achieves consistent and perceptually aligned
prompt-based scoring, allowing fine-grained control over evaluation semantics.

## Key concepts

- [[concepts/image-quality-assessment|Image Quality Assessment]]
- [[concepts/prompt-learning|Prompt Learning]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/0525 - Probabilistic Prompt Adaptation for Unified Image Aesthetics and Quality Assessment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hara, Takayuki, Otsuka, Yuya

