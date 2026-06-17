---
doc_type: short
full_text: sources/3823 - WorldGen - From Text to Traversable and Interactive 3D Worlds.md
---

# 3823. WorldGen: From Text to Traversable and Interactive 3D Worlds

**Source type:** CVPR 2026 accepted paper
**Paper title:** WorldGen: From Text to Traversable and Interactive 3D Worlds
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_WorldGen_From_Text_to_Traversable_and_Interactive_3D_Worlds_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_WorldGen_From_Text_to_Traversable_and_Interactive_3D_Worlds_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce WorldGen, a method for generating large, fully formed, navigable 3D worlds from a
single text prompt. Existing approaches to 3D scene generation often trade off scene diversity,
completeness, and correctness in different ways. We push this envelope by producing large scenes
explicitly decomposed into individual, high-quality 3D meshes, making them compatible with standard
game engines. Our approach first uses a language-driven procedural generator to lay out the scene's
basic volumes and navigable regions. An image generator then establishes the scene's theme, style,
and details. Next, we obtain a high-quality, compositional 3D reconstruction of the planned scene.
This step first uses an image-to-3D model to perform a holistic reconstruction that implicitly
determines the shape and location of all scene objects, accounting for context and navigability. The
reconstruction is then decomposed into individual entities, which are regenerated at higher
resolution, synthesizing additional details with guidance from the image generator. We ablate key
design choices and compare qualitatively against existing scene generators, showing that our design
addresses their gaps.

## Key concepts

- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/3d-scene-generation|3D Scene Generation]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/3823 - WorldGen - From Text to Traversable and Interactive 3D Worlds]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Dilin, Jung, Hyunyoung, Monnier, Tom, Sohn, Kihyuk, Zou, Chuhang, Xiang, Xiaoyu, Yeh, Yu-Ying, Liu, Di, Huang, Zixuan, Nguyen-Phuoc, Thu, Fan, Yuchen, Oprea, Sergiu, Wang, Ziyan, Shapovalov, Roman, Sarafianos, Nikolaos, Groueix, Thibault, Toisoul, Antoine, Dhar, Prithviraj, Chu, Xiao, Chen, Minghao, Park, Geon Yeong, Ranjan, Rakesh, Vedaldi, Andrea

