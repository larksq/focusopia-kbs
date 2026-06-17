---
doc_type: short
full_text: sources/2009 - BiomedCCPL - Causal Conditional Prompt Learning for Biomedical Vision-Language Models.md
---

# 2009. BiomedCCPL: Causal Conditional Prompt Learning for Biomedical Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** BiomedCCPL: Causal Conditional Prompt Learning for Biomedical Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cui_BiomedCCPL_Causal_Conditional_Prompt_Learning_for_Biomedical_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cui_BiomedCCPL_Causal_Conditional_Prompt_Learning_for_Biomedical_Vision-Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision-language models (VLMs) have demonstrated strong potential for adapting to downstream
biomedical tasks with limited training samples. However, their generalization to unseen classes
within the same dataset remains limited, as the image-text alignment semantics often rely on
spurious cues present in seen classes that do not transfer. To tackle this, we propose BiomedCCPL
(Causal Conditional Prompt Learning), a framework that uses VGAP (Visual Grounder with Adaptive
Prototype) to generate image-conditional prompts from multi-scale adaptive prototypes and employs
SCD (Synergistic Causal Disentanglement) to regularize the generation of image-conditional prompts.
Guided by insights from a causal analysis of generalization to unseen classes, SCD leverages
multiple synergistic learning objectives to perform front-door adjustment, ensuring that the
dynamically generated image-conditional prompts focus on underlying diagnostic image features shared
across seen and unseen classes. Experiments on 11 datasets across 9 modalities demonstrate that
BiomedCCPL effectively enhances the model's data efficiency and generalization ability. In
particular, on the Base-to-Novel task, BiomedCCPL achieves an average HM of 79.98%, surpassing the
previous state-of-the-art by 6.45%. Code is available at https://github.com/burgers0708/BiomedCCPL.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/prompt-learning|Prompt Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2009 - BiomedCCPL - Causal Conditional Prompt Learning for Biomedical Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Cui, Xueliang, Zhang, Juncai, Hou, Jiacheng, Lu, Dan, Zhang, Hao, Wang, Ruxin

