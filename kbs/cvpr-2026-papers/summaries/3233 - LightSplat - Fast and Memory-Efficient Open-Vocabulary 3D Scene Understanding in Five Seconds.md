---
doc_type: short
full_text: sources/3233 - LightSplat - Fast and Memory-Efficient Open-Vocabulary 3D Scene Understanding in Five Seconds.md
---

# 3233. LightSplat: Fast and Memory-Efficient Open-Vocabulary 3D Scene Understanding in Five Seconds

**Source type:** CVPR 2026 accepted paper
**Paper title:** LightSplat: Fast and Memory-Efficient Open-Vocabulary 3D Scene Understanding in Five Seconds
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bang_LightSplat_Fast_and_Memory-Efficient_Open-Vocabulary_3D_Scene_Understanding_in_Five_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bang_LightSplat_Fast_and_Memory-Efficient_Open-Vocabulary_3D_Scene_Understanding_in_Five_CVPR_2026_paper.pdf

## Abstract-backed summary

Open-vocabulary 3D scene understanding enables users to segment novel objects in complex 3D
environments through natural language. However, existing approaches remain slow, memory-intensive,
and overly complex due to iterative optimization and dense per-Gaussian feature assignments. To
address this, we propose LightSplat, a fast and memory-efficient training-free framework that
injects compact 2-byte semantic indices into 3D representations from multi-view images. By assigning
semantic indices only to salient regions and managing them with a lightweight index-feature mapping,
LightSplat eliminates costly feature optimization and storage overhead. We further ensure semantic
consistency and efficient inference via single-step clustering that links geometrically and
semantically related masks in 3D. We evaluate our method on LERF-OVS, ScanNet, and DL3DV-OVS across
complex indoor-outdoor scenes. As a result, LightSplat achieves state-of-the-art performance with up
to 50-400x speedup and 64x lower memory, enabling scalable language-driven 3D understanding. For
more details, visit our project page https://vision3d-lab.github.io/lightsplat/.

## Key concepts

- [[concepts/3d-visual-grounding|3D Visual Grounding]]
- [[concepts/open-vocabulary-3d-scene-understanding|Open-Vocabulary 3D Scene Understanding]]
- [[concepts/open-vocabulary-perception|Open-Vocabulary Perception]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]

## Source note

- [[sources/3233 - LightSplat - Fast and Memory-Efficient Open-Vocabulary 3D Scene Understanding in Five Seconds]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bang, Jaehun, Kim, Jinhyeok, Kim, Minji, Jeong, Seungheon, Joo, Kyungdon

