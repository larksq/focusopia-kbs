---
doc_type: short
full_text: sources/0066 - One Patch to Caption Them All - A Unified Zero-Shot Captioning Framework.md
---

# 0066. One Patch to Caption Them All: A Unified Zero-Shot Captioning Framework

**Source type:** CVPR 2026 accepted paper
**Paper title:** One Patch to Caption Them All: A Unified Zero-Shot Captioning Framework
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bianchi_One_Patch_to_Caption_Them_All_A_Unified_Zero-Shot_Captioning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bianchi_One_Patch_to_Caption_Them_All_A_Unified_Zero-Shot_Captioning_CVPR_2026_paper.pdf

## Abstract-backed summary

Zero-shot captioners are recently proposed models that utilize common-space vision-language
representations to caption images without relying on paired image-text data. To caption an image,
they proceed by textually decoding a text-aligned image feature, but they limit their scope to
global representations and whole-image captions. We present a unified framework for zero-shot
captioning that shifts from an image-centric to a patch-centric paradigm, enabling the captioning of
arbitrary regions without the need of region-level supervision. Instead of relying on global image
representations, we treat individual patches as atomic captioning units and aggregate them to
describe arbitrary regions, from single patches to non-contiguous areas and entire images. We
analyze the key ingredients that enable current latent captioners to work in our novel proposed
framework. Experiments demonstrate that backbones producing meaningful, dense visual features, such
as DINO, are key to achieving state-of-the-art performance in multiple region-based captioning
tasks. Compared to other baselines and state-of-the-art competitors, our models achieve better
performance on zero-shot dense captioning and region-set captioning. We also introduce a new trace
captioning task that further demonstrates the effectiveness of patch-wise semantic representations
for flexible caption generation. Data and code are available at https://paciosoft.com/Patch-ioner/ .

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/temporal-action-localization|Temporal Action Localization]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0066 - One Patch to Caption Them All - A Unified Zero-Shot Captioning Framework]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bianchi, Lorenzo, Pacini, Giacomo, Carrara, Fabio, Messina, Nicola, Amato, Giuseppe, Falchi, Fabrizio

