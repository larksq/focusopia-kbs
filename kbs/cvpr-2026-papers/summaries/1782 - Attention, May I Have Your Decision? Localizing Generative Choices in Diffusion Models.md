---
doc_type: short
full_text: sources/1782 - Attention, May I Have Your Decision? Localizing Generative Choices in Diffusion Models.md
---

# 1782. Attention, May I Have Your Decision? Localizing Generative Choices in Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Attention, May I Have Your Decision? Localizing Generative Choices in Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zaleska_Attention_May_I_Have_Your_Decision_Localizing_Generative_Choices_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zaleska_Attention_May_I_Have_Your_Decision_Localizing_Generative_Choices_in_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-to-image diffusion models exhibit remarkable generative capabilities, yet their internal
operations remain opaque, particularly when handling prompts that are not fully descriptive. In such
scenarios, models must make implicit decisions to generate details not explicitly specified in the
text. This work investigates the hypothesis that this decision-making process is not diffuse but is
computationally localized within the model's architecture. While existing localization techniques
focus on prompt-related interventions, we notice that such explicit conditioning may differ from
implicit decisions. Therefore, we introduce a probing-based localization technique to identify the
layers with the highest attribute separability for concepts. Our findings indicate that the
resolution of ambiguous concepts is governed principally by self-attention layers, identifying them
as the most effective point for intervention. Based on this discovery, we propose ICM (Implicit
Choice-Modification) - a precise steering method that applies targeted interventions to a small
subset of layers. Extensive experiments confirm that intervening on these specific self-attention
layers yields superior debiasing performance compared to existing state-of-the-art methods,
minimizing artifacts common to less precise approaches.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1782 - Attention, May I Have Your Decision? Localizing Generative Choices in Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zaleska, Katarzyna, Popek, Łukasz, Wysoczańska, Monika, Deja, Kamil

