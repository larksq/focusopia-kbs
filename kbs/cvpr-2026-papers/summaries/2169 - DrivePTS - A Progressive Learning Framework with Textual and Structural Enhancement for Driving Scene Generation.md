---
doc_type: short
full_text: sources/2169 - DrivePTS - A Progressive Learning Framework with Textual and Structural Enhancement for Driving Scene Generation.md
---

# 2169. DrivePTS: A Progressive Learning Framework with Textual and Structural Enhancement for Driving Scene Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** DrivePTS: A Progressive Learning Framework with Textual and Structural Enhancement for Driving Scene Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_DrivePTS_A_Progressive_Learning_Framework_with_Textual_and_Structural_Enhancement_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_DrivePTS_A_Progressive_Learning_Framework_with_Textual_and_Structural_Enhancement_CVPR_2026_paper.pdf

## Abstract-backed summary

Synthesis of diverse driving scenes serves as a crucial data augmentation technique for validating
the robustness and generalizability of autonomous driving systems. Current methods aggregate
high-definition (HD) maps and 3D bounding boxes as geometric conditions in diffusion models for
conditional scene generation. However, implicit inter-condition dependency causes generation
failures when control conditions change independently. Additionally, these methods suffer from
insufficient details in both semantic and structural aspects. Specifically, brief and view-invariant
captions restrict semantic contexts, resulting in weak background modeling. Meanwhile, the standard
denoising loss with uniform spatial weighting neglects foreground structural details, causing visual
distortions and blurriness. To address these challenges, we propose DrivePTS, which incorporates
three key innovations. Firstly, our framework adopts a progressive learning strategy to mitigate
inter-dependency between geometric conditions, reinforced by an explicit mutual information
constraint. Secondly, a Vision-Language Model is utilized to generate multi-view hierarchical
descriptions across six semantic aspects, providing fine-grained textual guidance. Thirdly, a
frequency-guided structure loss is introduced to strengthen the model's sensitivity to
high-frequency elements, improving foreground structural fidelity. Extensive experiments demonstrate
that our DrivePTS achieves state-of-the-art fidelity and controllability in generating diverse
driving scenes. Notably, DrivePTS successfully generates rare scenes where prior methods fail,
highlighting its strong generalization ability.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-scene-generation|3D Scene Generation]]
- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2169 - DrivePTS - A Progressive Learning Framework with Textual and Structural Enhancement for Driving Scene Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Zhechao, Zeng, Yiming, Ma, Lufan, Fu, Zeqing, Bai, Chen, Yin, Dongshuo, Lin, Ziyao, Lu, Cheng

