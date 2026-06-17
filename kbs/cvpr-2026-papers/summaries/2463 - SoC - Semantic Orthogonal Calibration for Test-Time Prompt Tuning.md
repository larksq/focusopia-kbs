---
doc_type: short
full_text: sources/2463 - SoC - Semantic Orthogonal Calibration for Test-Time Prompt Tuning.md
---

# 2463. SoC: Semantic Orthogonal Calibration for Test-Time Prompt Tuning

**Source type:** CVPR 2026 accepted paper
**Paper title:** SoC: Semantic Orthogonal Calibration for Test-Time Prompt Tuning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fillioux_SoC_Semantic_Orthogonal_Calibration_for_Test-Time_Prompt_Tuning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fillioux_SoC_Semantic_Orthogonal_Calibration_for_Test-Time_Prompt_Tuning_CVPR_2026_paper.pdf

## Abstract-backed summary

With the increasing adoption of vision-language models (VLMs) in critical decision-making systems
such as in healthcare or autonomous driving, the calibration of their uncertainty estimates has
become paramount. Yet, this dimension has been largely underexplored in the VLM test-time
prompt-tuning (TPT) literature, which has prioritized on improving their discriminative performance.
Recent state-of-the-art methods advocate for enforcing full orthogonality over pairs of text prompt
embeddings to enhance separability, and therefore calibration. Nevertheless, as we theoretically
show in this work, the inherent gradients from fully orthogonal constraints will strongly push
semantically related classes away, ultimately making the model overconfident. Based on our findings,
we propose Semantic Orthogonal Calibration (SoC), a Huber-based regularizer that enforces smooth
prototype separation while preserving semantic proximity, thereby improving calibration compared to
prior orthogonality-based approaches. Across a comprehensive empirical validation, we demonstrate
that SoC consistently improves calibration performance, while also maintaining competitive
discriminative capabilities. Our code is available at github.com/leofillioux/SoC.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/prompt-learning|Prompt Learning]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2463 - SoC - Semantic Orthogonal Calibration for Test-Time Prompt Tuning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fillioux, Leo, Chakraborty, Omprakash, Ben Ayed, Ismail, Cournède, Paul-Henry, Christodoulidis, Stergios, Vakalopoulou, Maria, Dolz, Jose

