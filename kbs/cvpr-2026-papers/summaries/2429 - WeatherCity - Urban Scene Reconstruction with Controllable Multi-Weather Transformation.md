---
doc_type: short
full_text: sources/2429 - WeatherCity - Urban Scene Reconstruction with Controllable Multi-Weather Transformation.md
---

# 2429. WeatherCity: Urban Scene Reconstruction with Controllable Multi-Weather Transformation

**Source type:** CVPR 2026 accepted paper
**Paper title:** WeatherCity: Urban Scene Reconstruction with Controllable Multi-Weather Transformation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_WeatherCity_Urban_Scene_Reconstruction_with_Controllable_Multi-Weather_Transformation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_WeatherCity_Urban_Scene_Reconstruction_with_Controllable_Multi-Weather_Transformation_CVPR_2026_paper.pdf

## Abstract-backed summary

Editable high-fidelity 4D scenes are crucial for autonomous driving, as they can be applied to
end-to-end training and closed-loop simulation. However, existing reconstruction methods are
primarily limited to replicating observed scenes and lack the capability for diverse weather
simulation. While image-level weather editing methods tend to introduce scene artifacts and offer
poor controllability over the weather effects. To address these limitations, we propose WeatherCity,
a novel framework for 4D urban scene reconstruction and weather editing. Specifically, we leverage a
text-guided image editing model to achieve flexible editing of image weather backgrounds. To tackle
the challenge of multi-weather modeling, we introduce a novel weather Gaussian representation based
on shared scene features and dedicated weather-specific decoders. This representation is further
enhanced with a content consistency optimization, ensuring coherent modeling across different
weather conditions. Additionally, we design a physics-driven model that simulates dynamic weather
effects through particles and motion patterns. Extensive experiments on multiple datasets and
various scenes demonstrate that WeatherCity achieves flexible controllability, high fidelity, and
temporal consistency in 4D reconstruction and weather editing. Our framework not only enables
fine-grained control over weather conditions (e.g., light rain and heavy snow) but also supports
object-level manipulation within the scene. Codes are released at
https://github.com/IRMVLab/WeatherCity.

## Key concepts

- [[concepts/4d-scene-reconstruction|4D Scene Reconstruction]]
- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/text-guided-image-editing|Text-Guided Image Editing]]

## Source note

- [[sources/2429 - WeatherCity - Urban Scene Reconstruction with Controllable Multi-Weather Transformation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Wenhua, Guan, Huai, Liu, Zhe, Wang, Hesheng

