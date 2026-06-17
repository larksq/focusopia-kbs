---
doc_type: short
full_text: sources/2106 - CrossHOI-Bench - A Unified Benchmark for HOI Evaluation across Vision-Language Models and HOI-Specific Methods.md
---

# 2106. CrossHOI-Bench: A Unified Benchmark for HOI Evaluation across Vision-Language Models and HOI-Specific Methods

**Source type:** CVPR 2026 accepted paper
**Paper title:** CrossHOI-Bench: A Unified Benchmark for HOI Evaluation across Vision-Language Models and HOI-Specific Methods
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lei_CrossHOI-Bench_A_Unified_Benchmark_for_HOI_Evaluation_across_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lei_CrossHOI-Bench_A_Unified_Benchmark_for_HOI_Evaluation_across_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

HOI detection has long been dominated by task-specific models, sometimes with early vision-language
backbones such as CLIP. With the rise of large generative VLMs, a key question is whether standalone
VLMs can perform HOI detection competitively against specialized HOI methods. Existing benchmarks
such as HICO-DET require exact label matching under incomplete annotations, so any unmatched
prediction is marked wrong. This unfairly penalizes valid outputs, especially from less constrained
VLMs, and makes cross-paradigm comparison unreliable. To address this limitation, we introduce
CrossHOI-Bench, a multiple-choice HOI benchmark with explicit positives and curated negatives,
enabling unified and reliable evaluation of both VLMs and HOI-specific models. We further focus on
challenging scenarios, such as multi-person scenes and fine-grained interaction distinctions, which
are crucial for revealing real differences between the two paradigms. Experiments show that large
VLMs achieve competitive, sometimes superior, zero-shot performance, yet they struggle with multiple
concurrent actions and with correctly assigning interactions to the target person. Conversely,
HOI-specific methods remain weaker in general HOI reasoning but demonstrate stronger multi-action
recognition and more reliable identification of which person performs which action. These findings
expose complementary strengths and weaknesses of VLMs and HOI-specific methods, which existing
benchmarks fail to reveal due to incorrect penalization.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/2106 - CrossHOI-Bench - A Unified Benchmark for HOI Evaluation across Vision-Language Models and HOI-Specific Methods]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lei, Qinqian, Wang, Bo, Tan, Robby T.

