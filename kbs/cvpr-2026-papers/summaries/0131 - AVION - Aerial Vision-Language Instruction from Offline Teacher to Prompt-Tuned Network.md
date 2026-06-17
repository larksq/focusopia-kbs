---
doc_type: short
full_text: sources/0131 - AVION - Aerial Vision-Language Instruction from Offline Teacher to Prompt-Tuned Network.md
---

# 0131. AVION: Aerial Vision-Language Instruction from Offline Teacher to Prompt-Tuned Network

**Source type:** CVPR 2026 accepted paper
**Paper title:** AVION: Aerial Vision-Language Instruction from Offline Teacher to Prompt-Tuned Network
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_AVION_Aerial_Vision-Language_Instruction_from_Offline_Teacher_to_Prompt-Tuned_Network_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_AVION_Aerial_Vision-Language_Instruction_from_Offline_Teacher_to_Prompt-Tuned_Network_CVPR_2026_paper.pdf

## Abstract-backed summary

Adapting vision-language models to remote sensing imagery remains challenging due to two key
factors: limited semantic coverage in textual representations and insufficient adaptability of
visual features. These issues are particularly significant in aerial scenes, which involve various
visual appearances and fine-grained object distinctions. We propose AVION, a knowledge distillation
framework tailored for remote sensing adaptation of vision-language models. The teacher module
constructs semantically rich textual prototypes by collecting descriptions from a large language
model and verifying validity using remote sensing image features. The student module integrates
lightweight and learnable prompts into both vision and language encoders, guided by the teacher to
align embeddings and their cross-modal relationships. Once trained, the student operates
independently during inference. Experiments on six optical remote sensing benchmarks show that AVION
improves few-shot classification and base-class accuracy without degrading generalization to novel
categories. It also enhances mean recall for cross-modal retrieval, with minimal additional
trainable parameters.

## Key concepts

- [[concepts/cross-modal-retrieval|Cross-Modal Retrieval]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0131 - AVION - Aerial Vision-Language Instruction from Offline Teacher to Prompt-Tuned Network]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hu, Yu, Gu, Jianyang, Liu, Hao, Cao, Yue, Hamari, Jozsef, Liu, Zheng, Zardadi, Mohsen

