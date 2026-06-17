---
doc_type: short
full_text: sources/0184 - HoneyBee - Data Recipes for Vision-Language Reasoners.md
---

# 0184. HoneyBee: Data Recipes for Vision-Language Reasoners

**Source type:** CVPR 2026 accepted paper
**Paper title:** HoneyBee: Data Recipes for Vision-Language Reasoners
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bansal_HoneyBee_Data_Recipes_for_Vision-Language_Reasoners_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bansal_HoneyBee_Data_Recipes_for_Vision-Language_Reasoners_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in vision-language models (VLMs) have made them highly effective at reasoning tasks.
However, the principles underlying the construction of performant VL reasoning training datasets
remain poorly understood. In this work, we introduce several data curation approaches and study
their impacts on VL reasoning capabilities by carefully controlling training and evaluation setups.
We analyze the effects of context (image and question pair) sources, implement targeted data
interventions, and explore scaling up images, questions, and chain-of-thought (CoT) solutions. Our
findings reveal that (a) context source strategies significantly affect VLM performance, (b)
interventions such as auxiliary signals from image captions and the inclusion of text-only reasoning
yield substantial gains, and (c) scaling all data dimensions (e.g., unique questions per image and
unique CoTs per image-question pair) consistently improves reasoning capability. Motivated by these
insights, we introduce HoneyBee, a large-scale, high-quality CoT reasoning dataset with 2.5M
examples consisting 350K image-question pairs. VLMs trained with HoneyBee outperform
state-of-the-art models across model sizes. For instance, a HoneyBee-trained VLM with 3B parameters
outperforms the SOTA model and the base model by 7.8% and 24.8%, respectively, on MathVerse.
Furthermore, we propose a test-time scaling strategy that reduces decoding cost by 73% without
sacrificing accuracy. Overall, this work presents improved strategies for VL reasoning dataset
curation research.

## Key concepts

- [[concepts/chain-of-thought-reasoning|Chain-of-Thought Reasoning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0184 - HoneyBee - Data Recipes for Vision-Language Reasoners]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bansal, Hritik, Sachan, Devendra Singh, Chang, Kai-Wei, Grover, Aditya, Ghosh, Gargi, Yih, Wen-tau, Pasunuru, Ramakanth

