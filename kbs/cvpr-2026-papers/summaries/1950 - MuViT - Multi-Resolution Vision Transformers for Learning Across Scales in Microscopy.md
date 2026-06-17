---
doc_type: short
full_text: sources/1950 - MuViT - Multi-Resolution Vision Transformers for Learning Across Scales in Microscopy.md
---

# 1950. MuViT: Multi-Resolution Vision Transformers for Learning Across Scales in Microscopy

**Source type:** CVPR 2026 accepted paper
**Paper title:** MuViT: Multi-Resolution Vision Transformers for Learning Across Scales in Microscopy
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Mantes_MuViT_Multi-Resolution_Vision_Transformers_for_Learning_Across_Scales_in_Microscopy_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Mantes_MuViT_Multi-Resolution_Vision_Transformers_for_Learning_Across_Scales_in_Microscopy_CVPR_2026_paper.pdf

## Abstract-backed summary

Modern microscopy routinely produces gigapixel images that contain structures across multiple
spatial scales, from fine cellular morphology to broader tissue organization. Many analysis tasks
require combining these scales, yet most vision models operate at a single resolution or derive
multi-scale features from one view, limiting their ability to exploit the inherently
multi-resolution nature of microscopy data. We introduce MuViT, a transformer architecture built to
fuse true multi-resolution observations from the same underlying image. MuViT embeds all patches
into a shared world-coordinate system and extends rotary positional embeddings to these coordinates,
enabling attention to integrate large-scale context with high-resolution detail within a single
encoder. Across synthetic benchmarks, kidney histopathology, and high-resolution mouse-brain
microscopy, MuViT delivers consistent improvements over strong ViT and CNN baselines.
Multi-resolution MAE pretraining further produces scale-consistent representations that enhance
downstream tasks. These results demonstrate that explicit world-coordinate modelling provides a
simple yet powerful mechanism for leveraging multi-resolution information in large-scale microscopy
analysis. Code is available at github.com/weigertlab/muvit.

## Key concepts

- [[concepts/histopathology-image-analysis|Histopathology Image Analysis]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/1950 - MuViT - Multi-Resolution Vision Transformers for Learning Across Scales in Microscopy]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Mantes, Albert Dominguez, La Manno, Gioele, Weigert, Martin

