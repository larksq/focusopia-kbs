---
doc_type: short
full_text: sources/0779 - Cut to the Chase - Training-free Multimodal Summarization via Chain-of-Events.md
---

# 0779. Cut to the Chase: Training-free Multimodal Summarization via Chain-of-Events

**Source type:** CVPR 2026 accepted paper
**Paper title:** Cut to the Chase: Training-free Multimodal Summarization via Chain-of-Events
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/You_Cut_to_the_Chase_Training-free_Multimodal_Summarization_via_Chain-of-Events_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/You_Cut_to_the_Chase_Training-free_Multimodal_Summarization_via_Chain-of-Events_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal Summarization (MMS) aims to generate concise textual summaries by understanding and
integrating information across videos, transcripts, and images. However, existing approaches still
suffer from three main challenges: (1) reliance on domain-specific supervision, (2) implicit fusion
with weak cross-modal grounding, and (3) flat temporal modeling without event transitions. To
address these issues, we introduce **CoE**, a training-free MMS framework that performs structured
reasoning through a **Chain-of-Events** guided by a Hierarchical Event Graph (HEG). The HEG encodes
textual semantics into an explicit event hierarchy that scaffolds cross-modal grounding and temporal
reasoning. Guided by this structure, **CoE** localizes key visual cues, models event evolution and
causal transitions, and refines outputs via lightweight style adaptation for domain alignment.
Extensive experiments on eight diverse datasets demonstrate that **CoE** consistently outperforms
state-of-the-art video CoT baselines, achieving average gains of **+3.04 ROUGE**, **+9.51 CIDEr**,
and **+1.88 BERTScore**, highlighting its robustness, interpretability, and cross-domain
generalization. Our code is available at https://github.com/youxiaoxing/CoE.

## Key concepts

- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/open-vocabulary-recognition|Open-Vocabulary Recognition]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0779 - Cut to the Chase - Training-free Multimodal Summarization via Chain-of-Events]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: You, Xiaoxing, Huang, Qiang, Li, Lingyu, Chang, Xiaojun, Yu, Jun

