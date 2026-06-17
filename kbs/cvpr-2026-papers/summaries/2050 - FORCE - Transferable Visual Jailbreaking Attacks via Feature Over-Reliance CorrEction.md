---
doc_type: short
full_text: sources/2050 - FORCE - Transferable Visual Jailbreaking Attacks via Feature Over-Reliance CorrEction.md
---

# 2050. FORCE: Transferable Visual Jailbreaking Attacks via Feature Over-Reliance CorrEction

**Source type:** CVPR 2026 accepted paper
**Paper title:** FORCE: Transferable Visual Jailbreaking Attacks via Feature Over-Reliance CorrEction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_FORCE_Transferable_Visual_Jailbreaking_Attacks_via_Feature_Over-Reliance_CorrEction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_FORCE_Transferable_Visual_Jailbreaking_Attacks_via_Feature_Over-Reliance_CorrEction_CVPR_2026_paper.pdf

## Abstract-backed summary

The integration of new modalities enhances the capabilities of multimodal large language models
(MLLMs) but also introduces additional vulnerabilities. In particular, simple visual jailbreaking
attacks can manipulate open-source MLLMs more readily than sophisticated textual attacks. However,
these underdeveloped attacks exhibit extremely limited cross-model transferability, failing to
reliably identify vulnerabilities in closed-source MLLMs. In this work, we analyse the loss
landscape of these jailbreaking attacks and find that the generated attacks tend to reside in
high-sharpness regions, whose effectiveness is highly sensitive to even minor parameter changes
during transfer. To further explain the high-sharpness localisations, we analyse their feature
representations in both the intermediate layers and the spectral domain, revealing an improper
reliance on narrow layer representations and semantically poor frequency components. Building on
this, we propose a Feature Over-Reliance CorrEction (FORCE) method, which guides the attack to
explore broader feasible regions across layer features and rescales the influence of frequency
features according to their semantic content. By eliminating non-generalizable reliance on both
layer and spectral features, our method discovers flattened feasible regions for visual jailbreaking
attacks, thereby improving cross-model transferability. Extensive experiments demonstrate that our
approach effectively facilitates visual red-teaming evaluations against closed-source MLLMs.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/2050 - FORCE - Transferable Visual Jailbreaking Attacks via Feature Over-Reliance CorrEction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lin, Runqi, Paren, Alasdair, Yuan, Suqin, Li, Muyang, Torr, Philip, Bibi, Adel, Liu, Tongliang

