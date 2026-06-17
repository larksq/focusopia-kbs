---
doc_type: short
full_text: sources/3851 - UniChange - Unifying Change Detection with Multimodal Large Language Model.md
---

# 3851. UniChange: Unifying Change Detection with Multimodal Large Language Model

**Source type:** CVPR 2026 accepted paper
**Paper title:** UniChange: Unifying Change Detection with Multimodal Large Language Model
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_UniChange_Unifying_Change_Detection_with_Multimodal_Large_Language_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_UniChange_Unifying_Change_Detection_with_Multimodal_Large_Language_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

Change detection (CD) is a fundamental task for monitoring and analysing land cover dynamics. While
recent high performance models and high quality datasets have significantly advanced the field, a
critical limitation persists. Current models typically acquire limited knowledge from single-type
annotated data and cannot concurrently leverage diverse binary change detection (BCD) and semantic
change detection (SCD) datasets. This constraint leads to poor generalisation and limited
versatility. The recent advancements in Multimodal Large Language Models (MLLMs) introduce new
possibilities for a unified CD framework. We leverage the language priors and unification
capabilities of MLLMs to develop UniChange, the first MLLM-based unified change detection model.
UniChange integrates generative language abilities with specialised CD functionalities. We introduce
three special tokens: [T1], [T2], and [CHANGE], utilising their embeddings as the key to query
variations. This approach successfully accommodates both BCD and SCD tasks. Furthermore, UniChange
utilises text prompts to guide the identification of change categories, eliminating the reliance on
predefined classification heads. This design allows UniChange to effectively acquire knowledge from
multi-source datasets, even when their class definitions conflict. Experiments on four public
benchmarks (WHU-CD, S2Looking, LEVIR-CD+, and SECOND) demonstrate SOTA performance, achieving IoU
scores of 90.41, 53.04, 78.87, and 57.62, respectively, surpassing all previous methods. The code is
available at https://github.com/NKU-HLT/UniChange.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/remote-sensing|Remote Sensing]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3851 - UniChange - Unifying Change Detection with Multimodal Large Language Model]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Xu, Li, Danyang, Dong, Xiaohang, Wu, Tianhao, Yu, Hualong, Wang, Jianye, Li, Qicheng, Li, Xiang

