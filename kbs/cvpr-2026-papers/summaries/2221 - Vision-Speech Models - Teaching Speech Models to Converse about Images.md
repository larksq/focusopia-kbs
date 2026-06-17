---
doc_type: short
full_text: sources/2221 - Vision-Speech Models - Teaching Speech Models to Converse about Images.md
---

# 2221. Vision-Speech Models: Teaching Speech Models to Converse about Images

**Source type:** CVPR 2026 accepted paper
**Paper title:** Vision-Speech Models: Teaching Speech Models to Converse about Images
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Royer_Vision-Speech_Models_Teaching_Speech_Models_to_Converse_about_Images_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Royer_Vision-Speech_Models_Teaching_Speech_Models_to_Converse_about_Images_CVPR_2026_paper.pdf

## Abstract-backed summary

The recent successes of Vision-Language models raise the question of how to equivalently imbue a
pretrained speech model with vision understanding, an important milestone towards building a
multimodal speech model able to freely converse about images. Building such a conversational
Vision-Speech model brings its unique challenges: (i) paired image-speech datasets are much scarcer
than their image-text counterparts, (ii) ensuring real-time latency at inference is crucial thus
bringing compute and memory constraints, and (iii) the model should preserve prosodic features
(e.g., speaker tone) which cannot be inferred from text alone. In this work, we introduce MoshiVis,
augmenting a recent dialogue speech LLM, Moshi, with visual inputs through lightweight adaptation
modules. An additional dynamic gating mechanism enables the model to more easily switch between the
visual inputs and unrelated conversation topics. To reduce training costs, we design a simple
one-stage, parameter-efficient fine-tuning pipeline in which we leverage a mixture of image-text
(i.e., "speechless") and image-speech samples. We evaluate the model on downstream visual
understanding tasks with both audio and text prompts, and report qualitative samples of interactions
with MoshiVis.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2221 - Vision-Speech Models - Teaching Speech Models to Converse about Images]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Royer, Amélie, Böhle, Moritz, Mazaré, Laurent, Zeghidour, Neil, Défossez, Alexandre, Pérez, Patrick

