---
doc_type: short
full_text: sources/2145 - Towards High-resolution and Disentangled Reference-based Sketch Colorization.md
---

# 2145. Towards High-resolution and Disentangled Reference-based Sketch Colorization

**Source type:** CVPR 2026 accepted paper
**Paper title:** Towards High-resolution and Disentangled Reference-based Sketch Colorization
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yan_Towards_High-resolution_and_Disentangled_Reference-based_Sketch_Colorization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yan_Towards_High-resolution_and_Disentangled_Reference-based_Sketch_Colorization_CVPR_2026_paper.pdf

## Abstract-backed summary

Sketch colorization models have been widely studied to automate and assist in the creation of
animation frames and digital illustrations. However, current methods are still not satisfactory for
industrial standard applications in high-resolution synthesis and precise controllability of
details. To further enhance the synthesis quality and controllability, we propose an
image-referenced sketch colorization method based on the powerful SDXL backbone and leverage
sketches as spatial guidance and RGB images as color references. A split cross-attention mechanism
is coupled with spatial masks to separately colorize the foreground and background regions to avoid
spatial entanglement. A tagger network trained on a massive anime-style image dataset is employed to
extract attribution-level information from reference images and integrated into the pipeline to
provide precise control signals for synthesis. However, the increased resolution and number of
attention layers in the SDXL backbone and precise reference information from the tagger network
cause severe entanglement during colorization. We consequently combine a foreground encoder and a
background encoder for disentanglement and better synthesis quality. Furthermore, a high-quality
annotated and paired sketch colorization dataset is collected for fine-tuning. The proposed method
is the first to achieve high resolution high quality sketch colorization with precise control, and
obvious outperforms existing methods in quantitative and qualitative validations, as well as user
studies in both quality and controllability. Ablation study reveals the influence of each component.
Code and dataset will be made publicly available upon paper acceptance.

## Key concepts

- [[concepts/animatable-avatars|Animatable Avatars]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]

## Source note

- [[sources/2145 - Towards High-resolution and Disentangled Reference-based Sketch Colorization]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yan, Dingkun, Wang, Xinrui, Wang, Ru, Li, Zhuoru, Yu, Jinze, Iwasawa, Yusuke, Matsuo, Yutaka, Guo, Jiaxian

