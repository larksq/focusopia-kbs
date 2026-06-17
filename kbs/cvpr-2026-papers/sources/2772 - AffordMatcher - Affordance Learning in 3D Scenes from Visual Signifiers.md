---
doc_type: source
venue: CVPR 2026
paper_index: 2772
---

# 2772. AffordMatcher: Affordance Learning in 3D Scenes from Visual Signifiers

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Vu_AffordMatcher_Affordance_Learning_in_3D_Scenes_from_Visual_Signifiers_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Vu_AffordMatcher_Affordance_Learning_in_3D_Scenes_from_Visual_Signifiers_CVPR_2026_paper.pdf
- Authors: Vu, Nghia, Do, Tuong, Nguyen, Khang, Huang, Baoru, Le, Nhat, Nguyen, Binh Xuan, Tjiputra, Erman, Tran, Quang D., Prakash, Ravi, Chiu, Te-Chuan, Nguyen, Anh
- Local PDF: not downloaded

## Linked summary

- [[summaries/2772 - AffordMatcher - Affordance Learning in 3D Scenes from Visual Signifiers]]

## Concepts

- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/3d-visual-grounding|3D Visual Grounding]]
- [[concepts/affordance-grounding|Affordance Grounding]]
- [[concepts/point-cloud-understanding|Point Cloud Understanding]]

## Abstract

Affordance learning is a complex challenge in many applications, where existing approaches primarily
focus on the geometric structures, visual knowledge, and affordance labels of objects to determine
interactable regions. However, extending this learning capability to a scene is significantly more
complicated, as incorporating object- and scene-level semantics is not straightforward; for example,
3D instance identification often struggles with small, interactable, functional parts (i.e., knobs,
handles, etc.). In this work, we introduce AffordBridge, a large-scale dataset with 291,637
functional interaction annotations across 685 high-resolution indoor scenes in the form of point
clouds. Our affordance annotations are complemented by RGB images that are linked to the same
instances within scenes. Building upon our dataset, we propose AffordMatcher, an affordance learning
method that establishes coherent semantic correspondences between image-based and point cloud-based
instances for keypoint matching, enabling a more precise identification of affordance regions based
on cues, so-called visual signifiers. Experimental results on our dataset demonstrate the
effectiveness of our approach against other methods. Our code and dataset will be made publicly
available.

