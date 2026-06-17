---
doc_type: short
full_text: sources/0905 - Physically-Based Lighting Generation for Robotic Manipulation.md
---

# 0905. Physically-Based Lighting Generation for Robotic Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Physically-Based Lighting Generation for Robotic Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2508.01442v2
- PDF: https://arxiv.org/pdf/2508.01442v2

## Abstract-backed summary

In this paper, we propose the first framework that leverages physically-based inverse rendering for
novel lighting generation on existing real-world human demonstrations of robotic manipulation tasks.
Specifically, inverse rendering decomposes the first frame in each demonstration into geometric
(surface normal, depth) and material (albedo, roughness, metallic) properties, which are then used
to render appearance changes under different lighting sources. To improve efficiency and maintain
consistency across each generated sequence, we fine-tune Stable Video Diffusion on robot execution
videos for temporal lighting propagation. We evaluate our framework by measuring the visual quality
of the generated sequences, assessing its effectiveness in improving the imitation learning policy
performance (38.75\%) under six unseen real-world lighting conditions, and conduct ablation studies
on individual modules of the proposed framework. We further showcase three downstream applications
enabled by the proposed framework: background generation, object texture generation and distractor
positioning. The code for the framework will be made publicly available.

## Key concepts

- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/manipulation-this|Manipulation This]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Source note

- [[sources/0905 - Physically-Based Lighting Generation for Robotic Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Shutong Jin, Lezhong Wang, Ben Temming, Florian T. Pokorny

