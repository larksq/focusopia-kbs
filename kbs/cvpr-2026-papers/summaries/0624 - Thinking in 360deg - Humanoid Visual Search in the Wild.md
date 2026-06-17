---
doc_type: short
full_text: sources/0624 - Thinking in 360deg - Humanoid Visual Search in the Wild.md
---

# 0624. Thinking in 360deg: Humanoid Visual Search in the Wild

**Source type:** CVPR 2026 accepted paper
**Paper title:** Thinking in 360deg: Humanoid Visual Search in the Wild
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_Thinking_in_360deg_Humanoid_Visual_Search_in_the_Wild_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_Thinking_in_360deg_Humanoid_Visual_Search_in_the_Wild_CVPR_2026_paper.pdf

## Abstract-backed summary

Humans rely on the synergistic control of head (cephalomotor) and eye (oculomotor) to efficiently
search for visual information in 360deg. However, prior approaches to visual search are limited to a
static image, neglecting the physical embodiment and its interaction with the 3D world. How can we
develop embodied visual search agents as efficient as humans while bypassing the constraints imposed
by real-world hardware? To this end, we propose humanoid visual search where a humanoid agent
actively rotates its head to search for objects or paths in an immersive world represented by a
360deg panoramic image. To study visual search in visually-crowded real-world scenarios, we build H*
Bench, a new benchmark that moves beyond household scenes to challenging in-the-wild scenes that
necessitate advanced visual-spatial reasoning capabilities, such as transportation hubs, large-scale
retail spaces, urban streets, and public institutions. Our experiments first reveal that even
top-tier proprietary models falter, achieving only 30% success in object and path search. We then
use post-training techniques to enhance the open-source models, increasing its success rate by over
threefold for both object search (14.83% - 47.38%) and path search (6.44% - 24.94%) on the smallest
3B model. Notably, the lower ceiling of path search reveals its inherent difficulty, which we
attribute to the demand for sophisticated spatial commonsense. Our results not only show a promising
path forward but also quantify the immense challenge that remains in building MLLM agents that can
be seamlessly integrated into everyday human life.

## Key concepts

- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/spatial-reasoning|Spatial Reasoning]]

## Source note

- [[sources/0624 - Thinking in 360deg - Humanoid Visual Search in the Wild]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yu, Heyang, Han, Yinan, Zhang, Xiangyu, Yin, Baiqiao, Chang, Bowen, Han, Xiangyu, Liu, Xinhao, Zhang, Jing, Pavone, Marco, Feng, Chen, Xie, Saining, Li, Yiming

