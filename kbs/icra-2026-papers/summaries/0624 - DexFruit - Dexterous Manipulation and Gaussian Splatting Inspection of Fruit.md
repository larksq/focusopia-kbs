---
doc_type: short
full_text: sources/0624 - DexFruit - Dexterous Manipulation and Gaussian Splatting Inspection of Fruit.md
---

# 0624. DexFruit: Dexterous Manipulation and Gaussian Splatting Inspection of Fruit

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** DexFruit: Dexterous Manipulation and Gaussian Splatting Inspection of Fruit
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2508.07118v3
- PDF: https://arxiv.org/pdf/2508.07118v3

## Abstract-backed summary

DexFruit is a robotic manipulation framework that enables gentle, autonomous handling of fragile
fruit and precise evaluation of damage. Many fruits are fragile and prone to bruising, thus
requiring humans to manually harvest them with care. In this work, we demonstrate by using optical
tactile sensing, autonomous manipulation of fruit with minimal damage can be achieved. We show that
our tactile informed diffusion policies outperform baselines in both reduced bruising and
pick-and-place success rate across three fruits: strawberries, tomatoes, and blackberries. In
addition, we introduce FruitSplat, a novel technique to represent and quantify visual damage in
high-resolution 3D representation via 3D Gaussian Splatting (3DGS). Existing metrics for measuring
damage lack quantitative rigor or require expensive equipment. With FruitSplat, we distill a 2D
strawberry mask as well as a 2D bruise segmentation mask into the 3DGS representation. Furthermore,
this representation is modular and general, compatible with any relevant 2D model. Overall, we
demonstrate a 92% grasping policy success rate, up to a 20% reduction in visual bruising, and up to
an 31% improvement in grasp success rate on challenging fruit compared to our baselines across our
three tested fruits. We rigorously evaluate this result with over 630 trials. Please checkout our
website at https://dex-fruit.github.io .

## Key concepts

- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/gaussian-splatting-slam|Gaussian Splatting SLAM]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/0624 - DexFruit - Dexterous Manipulation and Gaussian Splatting Inspection of Fruit]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Aiden Swann, Alex Qiu, Matthew Strong, Angelina Zhang, Samuel Morstein, Kai Rayle, Monroe Kennedy

