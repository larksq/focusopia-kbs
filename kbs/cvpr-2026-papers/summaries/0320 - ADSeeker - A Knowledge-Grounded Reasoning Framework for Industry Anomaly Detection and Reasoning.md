---
doc_type: short
full_text: sources/0320 - ADSeeker - A Knowledge-Grounded Reasoning Framework for Industry Anomaly Detection and Reasoning.md
---

# 0320. ADSeeker: A Knowledge-Grounded Reasoning Framework for Industry Anomaly Detection and Reasoning

**Source type:** CVPR 2026 accepted paper
**Paper title:** ADSeeker: A Knowledge-Grounded Reasoning Framework for Industry Anomaly Detection and Reasoning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_ADSeeker_A_Knowledge-Grounded_Reasoning_Framework_for_Industry_Anomaly_Detection_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_ADSeeker_A_Knowledge-Grounded_Reasoning_Framework_for_Industry_Anomaly_Detection_and_CVPR_2026_paper.pdf

## Abstract-backed summary

Automatic vision inspection holds significant importance in industry inspection. While multimodal
large language models (MLLMs) exhibit strong language understanding capabilities and hold promise
for this task, their performance remains significantly inferior to that of human experts. In this
context, we identify two key challenges: (i) insufficient integration of anomaly detection (AD)
knowledge during pre-training and (ii) the lack of technically precise and context-aware language
generation for anomaly reasoning. To address these issues, we propose ADSeeker, an anomaly task
assistant designed to enhance inspection performance through knowledge-grounded reasoning. ADSeeker
first leverages a curated visual document knowledge base, SEEK-MVTec&VisA (SEEK-M&V), which we
construct to address the limitations of existing resources that rely solely on unstructured text.
SEEK-M&V includes semantic-rich descriptions and image-document pairs, enabling more comprehensive
anomaly understanding. To effectively retrieve and utilize this knowledge, we introduce the Query
Image-Knowledge Retrieval-Augmented Generation (Q2K RAG) framework. To further enhance the
performance in zero-shot anomaly detection (ZSAD), ADSeeker leverages the Hierarchical Sparse Prompt
mechanism and type-level features to efficiently extract anomaly patterns. Furthermore, to tackle
the challenge of limited industry anomaly detection (IAD) data, we introduce the largest-scale AD
dataset, Multi-type Anomaly (MulA), encompassing 72 multi-scale defect types across 26 categories.
Extensive experiments show that our plug-and-play framework, ADSeeker, achieves state-of-the-art
zero-shot performance on several benchmark datasets.

## Key concepts

- [[concepts/anomaly-detection|Anomaly Detection]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/visual-anomaly-detection|Visual Anomaly Detection]]
- [[concepts/zero-shot-anomaly-detection|Zero-Shot Anomaly Detection]]

## Source note

- [[sources/0320 - ADSeeker - A Knowledge-Grounded Reasoning Framework for Industry Anomaly Detection and Reasoning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Kai, Zhang, Zekai, Sun, Xihe, Wang, Anpeng, Nie, Jingmeng, Chen, Qinghui, Hao, Han, Guo, Jianyuan, Zhang, Jinglin

