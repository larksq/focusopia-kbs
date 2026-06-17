---
doc_type: short
full_text: sources/3122 - UniSpector - Towards Universal Open-set Defect Recognition via Spectral-Contrastive Visual Prompting.md
---

# 3122. UniSpector: Towards Universal Open-set Defect Recognition via Spectral-Contrastive Visual Prompting

**Source type:** CVPR 2026 accepted paper
**Paper title:** UniSpector: Towards Universal Open-set Defect Recognition via Spectral-Contrastive Visual Prompting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_UniSpector_Towards_Universal_Open-set_Defect_Recognition_via_Spectral-Contrastive_Visual_Prompting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_UniSpector_Towards_Universal_Open-set_Defect_Recognition_via_Spectral-Contrastive_Visual_Prompting_CVPR_2026_paper.pdf

## Abstract-backed summary

Although industrial inspection systems should be capable of recognizing unprecedented defects, most
existing approaches operate under a closed-set assumption, which prevents them from detecting novel
anomalies. While visual prompting offers a scalable alternative for industrial inspection, existing
methods often suffer from prompt embedding collapse due to high intra-class variance and subtle
inter-class differences. To resolve this, we propose UniSpector, which shifts the focus from naive
prompt-to-region matching to the principled design of a semantically structured and transferable
prompt topology. UniSpector employs the Spatial-Spectral Prompt Encoder to extract
orientation-invariant, fine-grained representations; these serve as a solid basis for the
Contrastive Prompt Encoder to explicitly regularize the prompt space into a semantically organized
angular manifold. Additionally, Prompt-guided Query Selection generates adaptive object queries
aligned with the prompt. We introduce Inspect Anything, the first benchmark for visual-prompt-based
open-set defect localization, where UniSpector significantly outperforms baselines by at least 19.7%
and 15.8% in AP50b and AP50m, respectively. These results show that our method enable a scalable,
retraining-free inspection paradigm for continuously evolving industrial environments, while
offering critical insights into the design of generic visual prompting.

## Key concepts

- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/open-world-learning|Open-World Learning]]
- [[concepts/open-world-recognition|Open-World Recognition]]

## Source note

- [[sources/3122 - UniSpector - Towards Universal Open-set Defect Recognition via Spectral-Contrastive Visual Prompting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Geonuk, Kim, Minhoi, Lee, Kangil, Kim, Minsu, Jeon, Hyeonseong, Han, Jeonghoon, Lim, Hyoungjoon, Yim, Junho

