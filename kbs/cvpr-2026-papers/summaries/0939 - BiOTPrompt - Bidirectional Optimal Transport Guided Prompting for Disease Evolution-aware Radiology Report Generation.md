---
doc_type: short
full_text: sources/0939 - BiOTPrompt - Bidirectional Optimal Transport Guided Prompting for Disease Evolution-aware Radiology Report Generation.md
---

# 0939. BiOTPrompt: Bidirectional Optimal Transport Guided Prompting for Disease Evolution-aware Radiology Report Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** BiOTPrompt: Bidirectional Optimal Transport Guided Prompting for Disease Evolution-aware Radiology Report Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_BiOTPrompt_Bidirectional_Optimal_Transport_Guided_Prompting_for_Disease_Evolution-aware_Radiology_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_BiOTPrompt_Bidirectional_Optimal_Transport_Guided_Prompting_for_Disease_Evolution-aware_Radiology_CVPR_2026_paper.pdf

## Abstract-backed summary

Radiology report generation (RRG) aims to automatically describe medical images via free-text
reports. In clinical practice, comparing current and prior chest X-rays is essential for assessing
disease progression, motivating the development of longitudinal RRG methods. However, most existing
approaches often struggle to capture fine-grained temporal changes, as they often rely on
unidirectional alignments or static reasoning pipelines, overlooking the bidirectional and
asymmetric nature of disease evolution. To tackle these challenges, we propose BiOTPrompt, a novel
framework for disease evolution-aware radiology report generation, which introduces a Bidirectional
Optimal Transport (BiOT) mechanism to explicitly model progression dynamics between historical and
current chest X-rays. By analyzing the asymmetry between bidirectional transport plans, BiOTPrompt
can identify newly emerged and resolved regions, which are then used to construct dynamic prompts
that guide large language models (LLMs) in generating clinically relevant diagnostic reports.
Furthermore, we incorporate a vision-language consistency constraint to ensure alignment between
visual evidence and textual descriptions, mitigating hallucinations and enhancing factual
correctness. Extensive experiments on the Longitudinal-MIMIC dataset demonstrate that BiOTPrompt
achieves state-of-the-art performance in both language metrics and clinical relevance, setting a new
standard for longitudinal radiology report generation.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/medical-vision-language-models|Medical Vision-Language Models]]
- [[concepts/radiology-report-generation|Radiology Report Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0939 - BiOTPrompt - Bidirectional Optimal Transport Guided Prompting for Disease Evolution-aware Radiology Report Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Tengfei, Fan, Yijian, Wang, Boyue, Hu, Yongli, Li, Mingjie, Li, Jinghua, Gao, Junbin, Chang, Xiaojun, Li, Zhihui, Yin, Baocai

