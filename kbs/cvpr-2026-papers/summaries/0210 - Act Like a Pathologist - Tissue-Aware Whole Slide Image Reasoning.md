---
doc_type: short
full_text: sources/0210 - Act Like a Pathologist - Tissue-Aware Whole Slide Image Reasoning.md
---

# 0210. Act Like a Pathologist: Tissue-Aware Whole Slide Image Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Act Like a Pathologist: Tissue-Aware Whole Slide Image Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Huang_Act_Like_a_Pathologist_Tissue-Aware_Whole_Slide_Image_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Huang_Act_Like_a_Pathologist_Tissue-Aware_Whole_Slide_Image_Reasoning_CVPR_2026_paper.pdf

## Abstract-backed summary

Computational pathology has advanced rapidly in recent years, driven by domain-specific image
encoders and growing interest in using vision-language models to answer natural-language questions
about diseases. Yet, the core problem behind pathology question-answering remains unsolved,
considering that a gigapixel slide contains far more information than necessary for a given
question. Pathologists naturally navigate tissue and morphology complexity by scanning broadly, and
zooming in selectively according to the clinical questions. Current models, in contrast, rely on
uniform patch sampling or broad attention maps, often attending equally to irrelevant regions while
overlooking key visual evidence. In this work, we try to bring models closer to how humans actually
examine slides. We propose a question-guided, tissue-aware, and coarse-to-fine retrieval framework,
HistoSelect, that consists of two key components: a group sampler that identifies question-relevant
tissue regions, followed by a patch selector that retrieves the most informative patches within
those regions. By selecting only the most informative patches, our method becomes significantly more
efficient: reducing visual token usage by 70% on average, while improving accuracy across three
pathology QA tasks. Evaluated on 356,000 question-answer pairs, our approach outperforms existing
methods and produces answers grounded in interpretable, pathologist-consistent regions. Our results
suggest that bringing human-like search and attention patterns into WSI reasoning is a promising
direction for building practical and reliable pathology VLMs. Code is available at
https://github.com/winston52/HistoSelect.

## Key concepts

- [[concepts/histopathology-image-analysis|Histopathology Image Analysis]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0210 - Act Like a Pathologist - Tissue-Aware Whole Slide Image Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Huang, Wentao, Lyu, Weimin, Lou, Peiliang, Hu, Qingqiao, Hu, Xiaoling, Abousamra, Shahira, Han, Wenchao, Guo, Ruifeng, Zhou, Jiawei, Chen, Chao, Wang, Chen

