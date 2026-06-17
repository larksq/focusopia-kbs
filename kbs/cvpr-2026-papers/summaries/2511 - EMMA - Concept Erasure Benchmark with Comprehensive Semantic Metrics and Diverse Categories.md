---
doc_type: short
full_text: sources/2511 - EMMA - Concept Erasure Benchmark with Comprehensive Semantic Metrics and Diverse Categories.md
---

# 2511. EMMA: Concept Erasure Benchmark with Comprehensive Semantic Metrics and Diverse Categories

**Source type:** CVPR 2026 accepted paper
**Paper title:** EMMA: Concept Erasure Benchmark with Comprehensive Semantic Metrics and Diverse Categories
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wei_EMMA_Concept_Erasure_Benchmark_with_Comprehensive_Semantic_Metrics_and_Diverse_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wei_EMMA_Concept_Erasure_Benchmark_with_Comprehensive_Semantic_Metrics_and_Diverse_CVPR_2026_paper.pdf

## Abstract-backed summary

The widespread adoption of text-to-image (T2I) generation has raised concerns about privacy, bias,
and copyright violations. Concept erasure techniques offer a promising solution by selectively
removing undesired concepts from pre-trained models without requiring full retraining. However,
these methods are often evaluated on a limited set of concepts, relying on overly simplistic and
direct prompts. To test the boundaries of concept erasure techniques, and assess whether they truly
remove targeted concepts from model representations, we introduce EMMA, a benchmark that evaluates
five key dimensions of concept erasure over 13 metrics. EMMA goes beyond standard metrics like image
quality and time efficiency, testing robustness under challenging conditions, including indirect
descriptions, visually similar non-target concepts, and potential gender and ethnicity bias,
providing a socially aware analysis of method behavior. Using EMMA, we analyze five concept erasure
methods across five domains (objects, celebrities, art styles, NSFW, and copyright). Our results
show that existing methods struggle with implicit prompts (i.e., generating the erased concept when
it is indirectly referenced) and visually similar non-target concepts (i.e., failing to generate
non-target concepts resembling the erased one), while some amplify gender and ethnicity bias
compared to the original model. Code and prompts are available at
https://github.com/lobsterlulu/EMMA.

## Key concepts

- [[concepts/concept-erasure|Concept Erasure]]
- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/safety-alignment|Safety Alignment]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/2511 - EMMA - Concept Erasure Benchmark with Comprehensive Semantic Metrics and Diverse Categories]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wei, Lu, Nakashima, Yuta, Garcia, Noa

