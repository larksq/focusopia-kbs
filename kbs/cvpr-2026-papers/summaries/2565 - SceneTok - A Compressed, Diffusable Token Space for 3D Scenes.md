---
doc_type: short
full_text: sources/2565 - SceneTok - A Compressed, Diffusable Token Space for 3D Scenes.md
---

# 2565. SceneTok: A Compressed, Diffusable Token Space for 3D Scenes

**Source type:** CVPR 2026 accepted paper
**Paper title:** SceneTok: A Compressed, Diffusable Token Space for 3D Scenes
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Asim_SceneTok_A_Compressed_Diffusable_Token_Space_for_3D_Scenes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Asim_SceneTok_A_Compressed_Diffusable_Token_Space_for_3D_Scenes_CVPR_2026_paper.pdf

## Abstract-backed summary

We present SceneTok, a novel tokenizer for encoding view sets of scenes into a compressed and
diffusable set of unstructured tokens. Existing approaches for 3D scene representation and
generation commonly use 3D data structures or view-aligned fields. In contrast, we introduce the
first method that encodes scene information into a small set of permutation-invariant tokens that is
disentangled from the spatial grid. The scene tokens are predicted by a multi-view tokenizer given
many context views and rendered into novel views by employing a light-weight rectified flow decoder.
We show that the compression is 1-3 orders of magnitude stronger than for other representations
while still reaching state-of-the-art reconstruction quality. Further, our representation can be
rendered from novel trajectories, including ones deviating from the input trajectory, and we show
that the decoder gracefully handles uncertainty. Finally, the highly-compressed set of unstructured
latent scene tokens enables simple and efficient scene generation in 5 seconds, achieving a much
better quality-speed trade-off than previous paradigms.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/3d-scene-generation|3D Scene Generation]]
- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/2565 - SceneTok - A Compressed, Diffusable Token Space for 3D Scenes]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Asim, Mohammad, Wewer, Christopher, Lenssen, Jan Eric

