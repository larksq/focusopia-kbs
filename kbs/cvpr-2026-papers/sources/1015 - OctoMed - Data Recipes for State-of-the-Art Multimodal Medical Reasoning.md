---
doc_type: source
venue: CVPR 2026
paper_index: 1015
---

# 1015. OctoMed: Data Recipes for State-of-the-Art Multimodal Medical Reasoning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ossowski_OctoMed_Data_Recipes_for_State-of-the-Art_Multimodal_Medical_Reasoning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ossowski_OctoMed_Data_Recipes_for_State-of-the-Art_Multimodal_Medical_Reasoning_CVPR_2026_paper.pdf
- Authors: Ossowski, Timothy, Zhang, Sheng, Liu, Qianchu, Qin, Guanghui, Tan, Reuben, Naumann, Tristan, Hu, Junjie, Poon, Hoifung
- Local PDF: not downloaded

## Linked summary

- [[summaries/1015 - OctoMed - Data Recipes for State-of-the-Art Multimodal Medical Reasoning]]

## Concepts

- [[concepts/multimodal-chain-of-thought-reasoning|Multimodal Chain-of-Thought Reasoning]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

High-quality and carefully curated data is a cornerstone of training medical large language models,
as it directly impacts both generalization and robustness to unseen clinical tasks. We investigate
strategies for training and data curation to develop a robust multimodal reasoning model in the
medical domain. Our work focuses on supervised fine-tuning (SFT) and explores data recipes that
leverage structured reasoning traces. Using our proposed data recipe, we scale experiments to a
dataset of over 8 million examples and 6.8 billion response tokens, achieving state-of-the-art
performance among open-source models across diverse out-of-distribution medical benchmark tasks. Our
results further indicate that curating a high-quality, diverse training dataset with varying
structured reasoning trace lengths enables the fine-tuned model to self-calibrate its reasoning
trajectory lengths based on the downstream task, without explicit supervision. We present key
insights, describe the data curation strategy, and outline next steps toward developing robust
medical vision-language reasoning systems.

