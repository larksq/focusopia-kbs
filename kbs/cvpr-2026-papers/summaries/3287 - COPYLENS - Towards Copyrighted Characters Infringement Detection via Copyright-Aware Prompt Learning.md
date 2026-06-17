---
doc_type: short
full_text: sources/3287 - COPYLENS - Towards Copyrighted Characters Infringement Detection via Copyright-Aware Prompt Learning.md
---

# 3287. COPYLENS: Towards Copyrighted Characters Infringement Detection via Copyright-Aware Prompt Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** COPYLENS: Towards Copyrighted Characters Infringement Detection via Copyright-Aware Prompt Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jin_COPYLENS_Towards_Copyrighted_Characters_Infringement_Detection_via_Copyright-Aware_Prompt_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jin_COPYLENS_Towards_Copyrighted_Characters_Infringement_Detection_via_Copyright-Aware_Prompt_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent advances in text-to-image (T2I) generation can produce highly resembling images of
copyrighted characters, often indistinguishable from official depictions, raising serious concerns
about intellectual property infringement. Consequently, robust detection of copyright character
infringement is urgently needed. Yet, existing methods exhibit limited alignment with human
judgments regarding the likelihood of infringement. To bridge this gap, we propose CopyLens, a novel
prompt optimization framework that automatically refines textual prompts for vision-language
model-based detectors to better match human infringement judgments. Our approach establishes a
closed-loop refinement process between a large vision-language model (LVLM) and a large language
model (LLM): the LVLM assesses generated images for copyright detection, while the LLM iteratively
optimizes detection prompts via meta-prompting, guided by feedback signals derived from human
annotation consistency. To facilitate the assessment of prompt-human alignment, we introduce
CopyChars, a new large-scale dataset of over 7,000 AI-generated images spanning more than 100
popular copyrighted characters, along with detailed human annotations on potential infringement.
Extensive experiments on CopyChars show that the proposed CopyLens can improve detection performance
by 5% to 10% compared to recent state-of-the-art methods. This work offers a scalable and automated
solution for visual copyright protection and highlights the critical role of prompt engineering.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/prompt-learning|Prompt Learning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3287 - COPYLENS - Towards Copyrighted Characters Infringement Detection via Copyright-Aware Prompt Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jin, Yaoyu, Yang, Xiaochun, Liu, Hong, Wang, Leixia, Li, Jian, Ding, Rui, Wang, Bin

