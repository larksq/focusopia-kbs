---
doc_type: short
full_text: sources/1206 - ManipForce - Force-Guided Policy Learning with Frequency-Aware Representation for Contact-Rich Manipulation.md
---

# 1206. ManipForce: Force-Guided Policy Learning with Frequency-Aware Representation for Contact-Rich Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** ManipForce: Force-Guided Policy Learning with Frequency-Aware Representation for Contact-Rich Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.19047v1
- PDF: https://arxiv.org/pdf/2509.19047v1

## Abstract-backed summary

Contact-rich manipulation tasks such as precision assembly require precise control of interaction
forces, yet existing imitation learning methods rely mainly on vision-only demonstrations. We
propose ManipForce, a handheld system designed to capture high-frequency force-torque (F/T) and RGB
data during natural human demonstrations for contact-rich manipulation. Building on these
demonstrations, we introduce the Frequency-Aware Multimodal Transformer (FMT). FMT encodes
asynchronous RGB and F/T signals using frequency- and modality-aware embeddings and fuses them via
bi-directional cross-attention within a transformer diffusion policy. Through extensive experiments
on six real-world contact-rich manipulation tasks - such as gear assembly, box flipping, and battery
insertion - FMT trained on ManipForce demonstrations achieves robust performance with an average
success rate of 83% across all tasks, substantially outperforming RGB-only baselines. Ablation and
sampling-frequency analyses further confirm that incorporating high-frequency F/T data and
cross-modal integration improves policy performance, especially in tasks demanding high precision
and stable contact.

## Key concepts

- [[concepts/aware-policy|Aware Policy]]
- [[concepts/contact-rich|Contact Rich]]
- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]

## Source note

- [[sources/1206 - ManipForce - Force-Guided Policy Learning with Frequency-Aware Representation for Contact-Rich Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Geonhyup Lee, Yeongjin Lee, Kangmin Kim, Seongju Lee, Sangjun Noh, Seunghyeok Back, Kyoobin Lee

