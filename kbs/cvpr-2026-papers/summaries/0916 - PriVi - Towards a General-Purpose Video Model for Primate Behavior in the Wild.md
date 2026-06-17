---
doc_type: short
full_text: sources/0916 - PriVi - Towards a General-Purpose Video Model for Primate Behavior in the Wild.md
---

# 0916. PriVi: Towards a General-Purpose Video Model for Primate Behavior in the Wild

**Source type:** CVPR 2026 accepted paper
**Paper title:** PriVi: Towards a General-Purpose Video Model for Primate Behavior in the Wild
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mueller_PriVi_Towards_a_General-Purpose_Video_Model_for_Primate_Behavior_in_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mueller_PriVi_Towards_a_General-Purpose_Video_Model_for_Primate_Behavior_in_CVPR_2026_paper.pdf

## Abstract-backed summary

Non-human primates are our closest living relatives, and analyzing their behavior is central to
research in cognition, evolution, and conservation. Computer vision could greatly aid this research,
but existing methods often rely on human-centric pretrained models and focus on single datasets,
which limits generalization. We address this limitation by shifting from a model-centric to a
data-centric approach and introduce PriVi, a large-scale primate-centric video pretraining dataset.
PriVi contains 424 hours of curated video, combining 174 hours from behavioral research across 11
settings with 250 hours of diverse web-sourced footage, assembled through a scalable data curation
pipeline. We continue pretraining V-JEPA, a large-scale video model, on PriVi to learn
primate-specific representations and evaluate it using a lightweight frozen classifier. Across four
benchmark datasets - ChimpACT, PanAf500, BaboonLand, and ChimpBehave - our approach consistently
outperforms prior work, including fully finetuned baselines, and scales favorably with fewer labels.
These results demonstrate for the first time that domain-level pretraining, where pretraining is
conducted on similar data but not the target dataset itself, works for video models. Our
primate-centric pretraining substantially improves data efficiency and generalization, making it a
promising approach for low-label applications. Dataset, code, and models are available at
https://privi.eckerlab.org.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/0916 - PriVi - Towards a General-Purpose Video Model for Primate Behavior in the Wild]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mueller, Felix B., Meier, Jan F., Lueddecke, Timo, Vogg, Richard, Freixanet, Roger L., Hassler, Valentin, Bosshard, Tiffany, Karakoc, Elif, O'Hearn, William J., Pereira, Sofia M., Sehner, Sandro, Wierucka, Kaja, Burkart, Judith, Fichtel, Claudia, Fischer, Julia, Gail, Alexander, Hobaiter, Catherine, Ostner, Julia, Samuni, Liran, Schülke, Oliver, Shahidi, Neda, Wessling, Erin G., Ecker, Alexander S.

