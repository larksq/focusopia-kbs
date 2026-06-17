---
doc_type: short
full_text: sources/2608 - Test-Time Attention Purification for Backdoored Large Vision Language Models.md
---

# 2608. Test-Time Attention Purification for Backdoored Large Vision Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Test-Time Attention Purification for Backdoored Large Vision Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Test-Time_Attention_Purification_for_Backdoored_Large_Vision_Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Test-Time_Attention_Purification_for_Backdoored_Large_Vision_Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite the strong multimodal performance, large vision-language models (LVLMs) are vulnerable
during fine-tuning to backdoor attacks, where adversaries insert trigger-embedded samples into the
training data to implant behaviors that can be maliciously activated at test time. Existing defenses
typically rely on retraining backdoored parameters (e.g., adapters or LoRA modules) with clean data,
which is computationally expensive and often degrades model performance. In this work, we provide a
new mechanistic understanding of backdoor behaviors in LVLMs: the trigger does not influence
prediction through low-level visual patterns, but through abnormal cross-modal attention
redistribution, where trigger-bearing visual tokens steal attention away from the textual context --
a phenomenon we term attention stealing. Motivated by this, we propose CleanSight, a training-free,
plug-and-play defense that operates purely at test time. CleanSight (i) detects poisoned inputs
based on the relative visual-text attention ratio in selected cross-modal fusion layers, and (ii)
purifies the input by selectively pruning the suspicious high-attention visual tokens to neutralize
the backdoor activation. Extensive experiments show that CleanSight significantly outperforms
existing pixel-based purification defenses across diverse datasets and backdoor attack types, while
preserving the model's utility on both clean and poisoned samples.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2608 - Test-Time Attention Purification for Backdoored Large Vision Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Zhifang, Yang, Bojun, He, Shuo, Chen, Weitong, Zhang, Wei Emma, Maennel, Olaf, Feng, Lei, Xu, Miao

