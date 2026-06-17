---
doc_type: short
full_text: sources/0824 - Fine-Grained Multi Image Object Hallucination Benchmark.md
---

# 0824. Fine-Grained Multi Image Object Hallucination Benchmark

**Source type:** CVPR 2026 accepted paper
**Paper title:** Fine-Grained Multi Image Object Hallucination Benchmark
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Min_Fine-Grained_Multi_Image_Object_Hallucination_Benchmark_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Min_Fine-Grained_Multi_Image_Object_Hallucination_Benchmark_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal Large Language Models (MLLMs) are increasingly deployed in multi-image scenarios
requiring complex reasoning across visual contexts. However, current MLLMs remain fundamentally
limited by object hallucination--generating plausible yet factually inconsistent descriptions about
objects. Existing benchmarks, designed primarily for single-image settings or providing only
high-level multi-image assessments, cannot systematically diagnose how visual complexity and
reasoning demands trigger hallucination. To address this gap, we introduce MIOH, a fine-grained
multi-image object hallucination benchmark that systematically evaluates object hallucination across
four foundational tasks (existence, counting, attribute, position) through three multi-image
reasoning patterns (comprehensive, comparative, selective) under three controlled adversarial
pressures (visual context scale, perceptual difficulty, contextual bias). Through evaluation of 29
models, we reveal that even state-of-the-art systems like GPT-5 and Gemini-2.5-Pro exhibit distinct
failure patterns across different reasoning patterns and tasks. Our evaluation reveals that
hallucination stems not merely from perceptual failures but from integration-stage limitations when
maintaining object representations across multiple images. MIOH provides a controlled framework for
analyzing multi-image object hallucination and serves as a critical evaluation tool for developing
more reliable multimodal AI systems.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-hallucination|Multimodal Hallucination]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/0824 - Fine-Grained Multi Image Object Hallucination Benchmark]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Min, Joonki, Kim, Chaeyun, Choi, Hyungwook, Kim, Yejin, Kim, Kihyun, Jo, Yohan, Lee, Joonseok

