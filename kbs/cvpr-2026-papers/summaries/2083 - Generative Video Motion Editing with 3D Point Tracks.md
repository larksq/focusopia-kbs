---
doc_type: short
full_text: sources/2083 - Generative Video Motion Editing with 3D Point Tracks.md
---

# 2083. Generative Video Motion Editing with 3D Point Tracks

**Source type:** CVPR 2026 accepted paper
**Paper title:** Generative Video Motion Editing with 3D Point Tracks
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_Generative_Video_Motion_Editing_with_3D_Point_Tracks_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_Generative_Video_Motion_Editing_with_3D_Point_Tracks_CVPR_2026_paper.pdf

## Abstract-backed summary

Camera and object motions are central to a video's narrative. However, precisely editing these
captured motions remains a significant challenge, especially under complex object movements. Current
motion-controlled image-to-video (I2V) approaches often lack full-scene context for consistent video
editing, while video-to-video (V2V) methods provide viewpoint changes or basic object translation,
but offer limited control over fine-grained object motion. We present a track-conditioned V2V
framework that enables joint editing of camera and object motion. We achieve this by conditioning a
video generation model on a source video and paired 3D point tracks representing source and target
motions. These 3D tracks establish sparse correspondences that transfer rich context from the source
video to new motions while preserving spatiotemporal coherence. Crucially, compared to 2D tracks, 3D
tracks provide explicit depth cues, allowing the model to resolve depth order and handle occlusions
for precise motion editing. Trained in two stages on synthetic and real data, our model supports
diverse motion edits, including joint camera/object manipulation, motion transfer, and non-rigid
deformation, unlocking new creative potential in video editing.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/video-editing|Video Editing]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2083 - Generative Video Motion Editing with 3D Point Tracks]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lee, Yao-Chih, Zhang, Zhoutong, Huang, Jiahui, Wang, Jui-Hsien, Lee, Joon-Young, Huang, Jia-Bin, Shechtman, Eli, Li, Zhengqi

