---
doc_type: short
full_text: sources/2494 - Material Magic Wand - Material-Aware Grouping of 3D Parts in Untextured Meshes.md
---

# 2494. Material Magic Wand: Material-Aware Grouping of 3D Parts in Untextured Meshes

**Source type:** CVPR 2026 accepted paper
**Paper title:** Material Magic Wand: Material-Aware Grouping of 3D Parts in Untextured Meshes
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jain_Material_Magic_Wand_Material-Aware_Grouping_of_3D_Parts_in_Untextured_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jain_Material_Magic_Wand_Material-Aware_Grouping_of_3D_Parts_in_Untextured_CVPR_2026_paper.pdf

## Abstract-backed summary

We introduce the problem of material-aware part grouping in untextured meshes.Many real-world
shapes, such as scales of pinecones or windows of buildings, contain repeated structures that share
the same material but exhibit geometric variations.When assigning materials to such meshes, these
repeated parts often require piece-by-piece manual identification and selection, which is tedious
and time-consuming.To address this, we propose Material Magic Wand, a tool that allows artists to
select part groups based on their estimated material properties -- when one part is selected, our
algorithm automatically retrieves all other parts likely to share the same material. The key
component of our approach is a part encoder that generates a material-aware embedding for each 3D
part, accounting for both local geometry and global context.We train our model with a supervised
contrastive loss that brings embeddings of material-consistent parts closer while separating those
of different materials;therefore, part grouping can be achieved by retrieving embeddings that are
close to the embedding of the selected part.To benchmark this task, we introduce a curated dataset
of 100 shapes with 241 part-level queries.We verify the effectiveness of our method through
extensive experiments and demonstrate its practical value in an interactive material assignment
application.

## Key concepts

- [[concepts/3d-asset-generation|3D Asset Generation]]
- [[concepts/3d-avatar-reconstruction|3D Avatar Reconstruction]]
- [[concepts/3d-reconstruction|3D Reconstruction]]

## Source note

- [[sources/2494 - Material Magic Wand - Material-Aware Grouping of 3D Parts in Untextured Meshes]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jain, Umangi, Kim, Vladimir, Gadelha, Matheus, Gilitschenski, Igor, Chen, Zhiqin

