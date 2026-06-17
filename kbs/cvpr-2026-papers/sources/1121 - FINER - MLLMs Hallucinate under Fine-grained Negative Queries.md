---
doc_type: source
venue: CVPR 2026
paper_index: 1121
---

# 1121. FINER: MLLMs Hallucinate under Fine-grained Negative Queries

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xiao_FINER_MLLMs_Hallucinate_under_Fine-grained_Negative_Queries_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xiao_FINER_MLLMs_Hallucinate_under_Fine-grained_Negative_Queries_CVPR_2026_paper.pdf
- Authors: Xiao, Rui, Kim, Sanghwan, Xian, Yongqin, Akata, Zeynep, Alaniz, Stephan
- Local PDF: not downloaded

## Linked summary

- [[summaries/1121 - FINER - MLLMs Hallucinate under Fine-grained Negative Queries]]

## Concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/preference-optimization|Preference Optimization]]

## Abstract

Multimodal large language models (MLLMs) struggle with hallucinations, particularly with
fine-grained queries, a challenge underrepresented by existing benchmarks that focus on coarse
image-related questions. We introduce **FI**ne-grained **NE**gative que**R**ies (**FINER**),
alongside two benchmarks: **FINER-CompreCap** and **FINER-DOCCI**. Using FINER, we analyze
hallucinations across four settings: multi-object, multi-attribute, multi-relation, and "what"
questions. Our benchmarks reveal that MLLMs hallucinate when fine-grained mismatches co-occur with
genuinely present elements in the image. To address this, we propose **FINER-Tuning**, leveraging
Direct Preference Optimization (DPO) on FINER-inspired data. Finetuning four frontier MLLMs with
FINER-Tuning yields up to 24.2% gains (InternVL3.5-14B) on hallucinations from our benchmarks, while
simultaneously improving performance on eight existing hallucination suites, and enhancing general
multimodal capabilities across six benchmarks. Code, benchmark, and models are available at
https://explainableml.github.io/finer-project/.

