---
doc_type: short
full_text: sources/0784 - When Pretty Isn't Useful - Investigating Why Modern Text-to-Image Models Fail as Reliable Training Data Generators.md
---

# 0784. When Pretty Isn't Useful: Investigating Why Modern Text-to-Image Models Fail as Reliable Training Data Generators

**Source type:** CVPR 2026 accepted paper
**Paper title:** When Pretty Isn't Useful: Investigating Why Modern Text-to-Image Models Fail as Reliable Training Data Generators
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Adamkiewicz_When_Pretty_Isnt_Useful_Investigating_Why_Modern_Text-to-Image_Models_Fail_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Adamkiewicz_When_Pretty_Isnt_Useful_Investigating_Why_Modern_Text-to-Image_Models_Fail_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent text-to-image (T2I) diffusion models produce visually stunning images and demonstrate
excellent prompt following. But do they perform well as synthetic vision data generators? In this
work, we revisit the promise of synthetic data as a scalable substitute for real training sets and
uncover a surprising performance regression. We generate large-scale synthetic datasets using
state-of-the-art T2I models released between 2022 and 2025, train standard classifiers solely on
this synthetic data, and evaluate them on real test data. Despite observable advances in visual
fidelity and prompt adherence, classification accuracy on real test data consistently declines with
newer T2I models as training data generators. Our analysis reveals a hidden trend: These models
collapse to a narrow, aesthetic-centric distribution that undermines diversity and real data
distribution coverage. Overall, our findings challenge a growing assumption in vision research,
namely that progress in generative realism implies progress in data realism. We thus highlight an
urgent need to rethink the capabilities of modern T2I models as reliable training data generators.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0784 - When Pretty Isn't Useful - Investigating Why Modern Text-to-Image Models Fail as Reliable Training Data Generators]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Adamkiewicz, Krzysztof, Moser, Brian B., Frolov, Stanislav, Nauen, Tobias Christian, Raue, Federico, Dengel, Andreas

