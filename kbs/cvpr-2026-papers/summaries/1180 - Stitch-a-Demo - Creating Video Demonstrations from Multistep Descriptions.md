---
doc_type: short
full_text: sources/1180 - Stitch-a-Demo - Creating Video Demonstrations from Multistep Descriptions.md
---

# 1180. Stitch-a-Demo: Creating Video Demonstrations from Multistep Descriptions

**Source type:** CVPR 2026 accepted paper
**Paper title:** Stitch-a-Demo: Creating Video Demonstrations from Multistep Descriptions
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_Stitch-a-Demo_Creating_Video_Demonstrations_from_Multistep_Descriptions_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_Stitch-a-Demo_Creating_Video_Demonstrations_from_Multistep_Descriptions_CVPR_2026_paper.pdf

## Abstract-backed summary

When obtaining visual illustrations from text descriptions, today's methods take a description with
a single text context--a caption, or an action description--and retrieve or generate the matching
visual context. However, prior work does not permit visual illustration of multistep descriptions,
e.g. a cooking recipe or a gardening instruction manual, and simply handling each step description
in isolation would result in an incoherent demonstration. We propose Stitch-a-Demo, a novel
retrieval-based method to assemble a video demonstration from a multistep description. The resulting
video contains clips, possibly from different sources, that accurately reflect all the step
descriptions, while being visually coherent. We formulate a training pipeline that creates
large-scale weakly supervised data containing diverse procedures and injects hard negatives that
promote both correctness and coherence. Validated on in-the-wild instructional videos, Stitch-a-Demo
achieves state-of-the-art performance, with gains up to 29% as well as dramatic wins in a human
preference study.

## Key concepts

- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]

## Source note

- [[sources/1180 - Stitch-a-Demo - Creating Video Demonstrations from Multistep Descriptions]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Chi Hsuan, Ashutosh, Kumar, Grauman, Kristen

