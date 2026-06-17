---
doc_type: short
full_text: sources/1946 - The LLM Bottleneck - Why Open-Source Vision LLMs Struggle with Hierarchical Visual Recognition.md
---

# 1946. The LLM Bottleneck: Why Open-Source Vision LLMs Struggle with Hierarchical Visual Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** The LLM Bottleneck: Why Open-Source Vision LLMs Struggle with Hierarchical Visual Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tan_The_LLM_Bottleneck_Why_Open-Source_Vision_LLMs_Struggle_with_Hierarchical_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tan_The_LLM_Bottleneck_Why_Open-Source_Vision_LLMs_Struggle_with_Hierarchical_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper reveals that many open-source large language models (LLMs) lack hierarchical knowledge
about our visual world, unaware of even well-established biology taxonomies. This shortcoming makes
LLMs a bottleneck for vision LLMs' hierarchical visual recognition (e.g., recognizing Anemone Fish
but not Vertebrate). We arrive at these findings using about one million four-choice visual question
answering (VQA) tasks constructed from six taxonomies and four image datasets. Interestingly,
finetuning a vision LLM using our VQA tasks reaffirms LLMs' bottleneck effect because the VQA tasks
improve the LLMs' hierarchical consistency in text-only tasks more than the vision LLMs'. We believe
that one cannot make vision LLMs understand our visual world hierarchically until LLMs possess
corresponding taxonomy knowledge.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/open-world-recognition|Open-World Recognition]]

## Source note

- [[sources/1946 - The LLM Bottleneck - Why Open-Source Vision LLMs Struggle with Hierarchical Visual Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tan, Yuwen, Qing, Yuan, Gong, Boqing

