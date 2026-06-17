---
doc_type: short
full_text: sources/3997 - Edit-aware RAW reconstruction.md
---

# 3997. Edit-aware RAW reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Edit-aware RAW reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Punnappurath_Edit-aware_RAW_reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Punnappurath_Edit-aware_RAW_reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

Users frequently edit camera images post-capture to achieve their preferred photofinishing style.
While editing in the RAW domain provides greater accuracy and flexibility, most edits are performed
on the camera's display-referred output (e.g., 8-bit sRGB JPEG) since RAW images are rarely stored.
Existing RAW reconstruction methods can recover RAW data from sRGB images, but these approaches are
typically optimized for pixel-wise RAW reconstruction fidelity and tend to degrade under diverse
rendering styles and editing operations. We introduce a plug-and-play, edit-aware loss function that
can be integrated into any existing RAW reconstruction framework to make the recovered RAWs more
robust to different rendering styles and edits. Our loss formulation incorporates a modular,
differentiable image signal processor (ISP) that simulates realistic photofinishing pipelines with
tunable parameters. During training, parameters for each ISP module are randomly sampled from
carefully designed distributions that model practical variations in real camera processing. The loss
is then computed in sRGB space between ground-truth and reconstructed RAWs rendered through this
differentiable ISP. Incorporating our loss improves sRGB reconstruction quality by up to 1.5-2 dB
PSNR across various editing conditions. Moreover, when applied to metadata-assisted RAW
reconstruction methods, our approach enables fine-tuning for target edits, yielding further gains.
Since photographic editing is the primary motivation for RAW reconstruction in consumer imaging, our
simple yet effective loss function provides a general mechanism for enhancing edit fidelity and
rendering flexibility across existing methods.

## Key concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/3997 - Edit-aware RAW reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Punnappurath, Abhijith, Zhao, Luxi, Zhao, Ke, Nguyen, Hue, Grzeszczuk, Radek, Brown, Michael S.

