---
doc_type: short
full_text: sources/1563 - LocateAnything3D - Vision-Language 3D Detection with Chain-of-Sight.md
---

# 1563. LocateAnything3D: Vision-Language 3D Detection with Chain-of-Sight

**Source type:** CVPR 2026 accepted paper
**Paper title:** LocateAnything3D: Vision-Language 3D Detection with Chain-of-Sight
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Man_LocateAnything3D_Vision-Language_3D_Detection_with_Chain-of-Sight_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Man_LocateAnything3D_Vision-Language_3D_Detection_with_Chain-of-Sight_CVPR_2026_paper.pdf

## Abstract-backed summary

To act in the world, a model must name what it sees and know where it is in 3D. Today's
vision-language models excel at open-ended 2D description and grounding, yet multi-object 3D
detection remains largely missing from the VLM toolbox. We present LocateAnything3D, a VLM-native
recipe that casts 3D detection as a next-token prediction problem. The key is a short, explicit
Chain-of-Sight (CoS) sequence that mirrors how people reason from images: find an object in 2D, then
infer its distance, size, and pose. The decoder first emits 2D detections as a visual
chain-of-thought, then predicts 3D boxes under an easy-to-hard curriculum: across objects, a
near-to-far order reduces early ambiguity and matches ego-centric utility; within each object, a
center-from-camera, dimensions, and rotation factorization ranks information by stability and
learnability. This VLM-native interface preserves open-vocabulary and visual-prompting capability
without specialized heads. On the challenging Omni3D benchmark, our model achieves state-of-the-art
results, with 49.89 AP, surpassing the previous best by +15.51 absolute improvement even when
baseline is given ground-truth 2D boxes. It also generalizes zero-shot to held-out categories with
strong calibration and robustness. By turning 3D detection into a disciplined next-token problem,
LocateAnything3D offers a practical foundation for models to perceive in 3D.

## Key concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1563 - LocateAnything3D - Vision-Language 3D Detection with Chain-of-Sight]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Man, Yunze, Wang, Shihao, Zhang, Guowen, Bjorck, Johan, Gui, Liang-Yan, Fan, Jim, Kautz, Jan, Wang, Yu-Xiong, Yu, Zhiding

