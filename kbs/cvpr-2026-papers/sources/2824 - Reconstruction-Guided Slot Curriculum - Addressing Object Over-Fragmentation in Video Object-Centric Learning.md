---
doc_type: source
venue: CVPR 2026
paper_index: 2824
---

# 2824. Reconstruction-Guided Slot Curriculum: Addressing Object Over-Fragmentation in Video Object-Centric Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Moon_Reconstruction-Guided_Slot_Curriculum_Addressing_Object_Over-Fragmentation_in_Video_Object-Centric_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Moon_Reconstruction-Guided_Slot_Curriculum_Addressing_Object_Over-Fragmentation_in_Video_Object-Centric_Learning_CVPR_2026_paper.pdf
- Authors: Moon, WonJun, Seong, Hyun Seok, Heo, Jae-Pil
- Local PDF: not downloaded

## Linked summary

- [[summaries/2824 - Reconstruction-Guided Slot Curriculum - Addressing Object Over-Fragmentation in Video Object-Centric Learning]]

## Concepts

- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/object-centric-learning|Object-Centric Learning]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Abstract

Video Object-Centric Learning seeks to decompose raw videos into a small set of object slots, but
existing slot-attention models often suffer from severe over-fragmentation. This is because the
model is implicitly encouraged to occupy all slots to minimize the reconstruction objective, thereby
representing a single object with multiple redundant slots. We tackle this limitation with a
reconstruction-guided slot curriculum (SlotCurri). Training starts with only a few coarse slots and
progressively allocates new slots where reconstruction error remains high, thus expanding capacity
only where it is needed and preventing fragmentation from the outset. Yet, during slot expansion,
meaningful sub-parts can emerge only if coarse-level semantics are already well separated; however,
with a small initial slot budget and an MSE objective, semantic boundaries remain blurry. Therefore,
we augment MSE with a structure-aware loss that preserves local contrast and edge information to
encourage each slot to sharpen its semantic boundaries. Lastly, we propose a cyclic inference that
rolls slots forward and then backward through the frame sequence, producing temporally consistent
object representations even in the earliest frames. All combined, SlotCurri addresses object
over-fragmentation by allocating representational capacity where reconstruction fails, further
enhanced by structural cues and cyclic inference. Notable FG-ARI gains of +6.8 on YouTube-VIS and
+8.3 on MOVi-C validate the effectiveness of SlotCurri. Our code is available at
github.com/wjun0830/SlotCurri.

