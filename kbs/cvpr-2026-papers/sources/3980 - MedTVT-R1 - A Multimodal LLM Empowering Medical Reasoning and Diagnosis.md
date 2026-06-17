---
doc_type: source
venue: CVPR 2026
paper_index: 3980
---

# 3980. MedTVT-R1: A Multimodal LLM Empowering Medical Reasoning and Diagnosis

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_MedTVT-R1_A_Multimodal_LLM_Empowering_Medical_Reasoning_and_Diagnosis_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_MedTVT-R1_A_Multimodal_LLM_Empowering_Medical_Reasoning_and_Diagnosis_CVPR_2026_paper.pdf
- Authors: Zhang, Yuting, Yuan, Kaishen, Lu, Hao, Yue, Yutao, Chen, Jintai, Wu, Kaishun
- Local PDF: not downloaded

## Linked summary

- [[summaries/3980 - MedTVT-R1 - A Multimodal LLM Empowering Medical Reasoning and Diagnosis]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/medical-vision-language-models|Medical Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Accurate and interpretable multi-disease diagnosis remains a critical challenge in medical research,
particularly when leveraging heterogeneous multimodal medical data. Current approaches often rely on
single-modal data, limiting their ability to comprehensively understand complex diseases. To address
this, we propose MedTVT-R1, a novel Multimodal Large Language Model (MLLM) framework designed to
integrate clinical multimodal data for reasoning and diagnosing multiple diseases. We construct
MedTVT-QA, a curated instruction dataset that provides question-answer pairs for physiological-level
interpretations and disease-level diagnoses with a Chain of Evidence approach. MedTVT-R1
incorporates a modality perception layer to capture inter-modal dependencies and adaptively weight
modality contributions. Additionally, we employ Group Relative Policy Optimization (GRPO)-based
Reinforcement Fine-Tuning with a Jaccard Reward function to enhance diagnostic reasoning.
Experimental results demonstrate MedTVT-R1's superiority in multimodal feature utilization and
multi-disease diagnosis, offering significant potential for clinical applications such as diagnostic
report generation and comorbidity reasoning. The dataset and code will be available on GitHub.

