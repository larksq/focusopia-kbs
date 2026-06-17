---
doc_type: short
full_text: sources/1564 - Dictionary-Aligned Concept Control for Safeguarding Multimodal LLMs.md
---

# 1564. Dictionary-Aligned Concept Control for Safeguarding Multimodal LLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** Dictionary-Aligned Concept Control for Safeguarding Multimodal LLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Luo_Dictionary-Aligned_Concept_Control_for_Safeguarding_Multimodal_LLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Luo_Dictionary-Aligned_Concept_Control_for_Safeguarding_Multimodal_LLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal Large Language Models (MLLMs) have been shown to be vulnerable to malicious queries that
can elicit unsafe responses. Recent work uses prompt engineering, response classification, or
finetuning to improve MLLM safety. Nevertheless, such approaches are often ineffective against
evolving malicious patterns, may require rerunning the query, or demand heavy computational
resources. Steering the activations of a frozen model at inference time has recently emerged as a
flexible and effective solution. However, existing steering methods for MLLMs typically handle only
a narrow set of safety-related concepts or struggle to adjust specific concepts without affecting
others. To address these challenges, we introduce Dictionary-Aligned Concept Control (DACO), a
framework that utilizes a curated concept dictionary and a Sparse Autoencoder (SAE) to provide
granular control over MLLM activations. First, we curate a dictionary of 15,000 multimodal concepts
by retrieving over 400,000 caption-image stimuli and summarizing their activations into concept
directions. We name the dataset DACO-400K. Second, we show that the curated dictionary can be used
to intervene activations via sparse coding. Third, we propose a new steering approach that uses our
dictionary to initialize the training of an SAE and automatically annotate the semantics of the SAE
atoms for safeguarding MLLMs. Experiments on multiple MLLMs (e.g., QwenVL, LLaVA, InternVL) across
safety benchmarks (e.g., MM-SafetyBench, JailBreakV) show that DACO significantly improves MLLM
safety while maintaining general-purpose capabilities.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-safety|Multimodal Safety]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1564 - Dictionary-Aligned Concept Control for Safeguarding Multimodal LLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Luo, Jinqi, Yang, Jinyu, Neiman, Tal, Fan, Lei, Yin, Bing, Tran, Son, Shah, Mubarak, Vidal, René

