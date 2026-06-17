---
doc_type: short
full_text: sources/3415 - FairLLaVA - Fairness-Aware Parameter-Efficient Fine-Tuning for Large Vision-Language Assistants.md
---

# 3415. FairLLaVA: Fairness-Aware Parameter-Efficient Fine-Tuning for Large Vision-Language Assistants

**Source type:** CVPR 2026 accepted paper
**Paper title:** FairLLaVA: Fairness-Aware Parameter-Efficient Fine-Tuning for Large Vision-Language Assistants
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bhosale_FairLLaVA_Fairness-Aware_Parameter-Efficient_Fine-Tuning_for_Large_Vision-Language_Assistants_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bhosale_FairLLaVA_Fairness-Aware_Parameter-Efficient_Fine-Tuning_for_Large_Vision-Language_Assistants_CVPR_2026_paper.pdf

## Abstract-backed summary

While powerful in image-conditioned generation, multimodal large language models (MLLMs) can display
uneven performance across demographic groups, highlighting fairness risks. In safety-critical
clinical settings, such disparities risk producing unequal diagnostic narratives and eroding trust
in AI-assisted decision-making. While fairness has been studied extensively in vision-only and
language-only models, its impact on MLLMs remains largely underexplored. To address these biases, we
introduce FairLLaVA, a parameter-efficient fine-tuning method that mitigates group disparities in
visual instruction tuning without compromising overall performance. By minimizing the mutual
information between target attributes, FairLLaVA regularizes the model's representations to be
demographic-invariant. The method can be incorporated as a lightweight plug-in, maintaining
efficiency with low-rank adapter fine-tuning, and provides an architecture-agnostic approach to fair
visual instruction following. Extensive experiments on large-scale chest radiology report generation
and dermoscopy visual question answering benchmarks show that FairLLaVA consistently reduces
inter-group disparities while improving both equity-scaled clinical performance and natural language
generation quality across diverse medical imaging modalities. Code can be accessed at
https://github.com/bhosalems/FairLLaVA.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3415 - FairLLaVA - Fairness-Aware Parameter-Efficient Fine-Tuning for Large Vision-Language Assistants]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bhosale, Mahesh, Wasi, Abdul, Srivastava, Shantam, Latif, Shifa, Luan, Tianyu, Gao, Mingchen, Doermann, David, Gong, Xuan

